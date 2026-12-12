'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

function getControlSelector(el) {
  if (!el || typeof el.getAttribute !== 'function') return null;
  const polaroidId = el.getAttribute('data-polaroid-id');
  if (polaroidId) return `[data-polaroid-id="${CSS.escape(polaroidId)}"]`;
  const testId = el.getAttribute('data-testid');
  if (testId) return `[data-testid="${CSS.escape(testId)}"]`;
  const action = el.getAttribute('data-gallery-action');
  if (action === 'stack-prev') return '[aria-label="Previous photo"]';
  if (action === 'stack-next') return '[aria-label="Next photo"]';
  return null;
}

/**
 * Defers downloading Framer Motion, the full 43-item dataset, and Caveat font
 * until the gallery approaches the viewport or receives interaction.
 * Keeps the server-rendered StaticPolaroidPreview mounted until the interactive
 * chunk resolves, guaranteeing 0 CLS, preserved keyboard focus, and immediate
 * first-click responsiveness.
 */
export default function PolaroidGalleryLoader({ headingId, children }) {
  const containerRef = useRef(null);
  const loadingRef = useRef(false);
  const focusedSelectorRef = useRef(null);
  const [pendingAction, setPendingAction] = useState(null);
  const [InteractiveTable, setInteractiveTable] = useState(null);

  const loadInteractive = useCallback(() => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    import('./PolaroidTable')
      .then((mod) => {
        const container = containerRef.current;
        const active = document.activeElement;
        if (container && active && container.contains(active)) {
          focusedSelectorRef.current = getControlSelector(active);
        }
        setInteractiveTable(() => mod.default);
      })
      .catch(() => {
        loadingRef.current = false;
      });
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || InteractiveTable) return;

    if (typeof IntersectionObserver === 'undefined') {
      loadInteractive();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          loadInteractive();
        }
      },
      { rootMargin: '500px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [InteractiveTable, loadInteractive]);

  // Restore keyboard focus to the matching interactive control after swap
  // (skipped when opening the modal, which manages its own dialog focus).
  useEffect(() => {
    if (!InteractiveTable || pendingAction?.type === 'open') return;
    const selector = focusedSelectorRef.current;
    if (!selector) return;
    focusedSelectorRef.current = null;
    const frame = window.requestAnimationFrame(() => {
      const target = containerRef.current?.querySelector(selector);
      if (target && target.offsetParent !== null) {
        target.focus();
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [InteractiveTable, pendingAction]);

  const handlePreviewClick = (event) => {
    if (InteractiveTable) return;
    const openBtn = event.target.closest?.('[data-gallery-open]');
    if (openBtn) {
      setPendingAction({
        type: 'open',
        index: Number(openBtn.getAttribute('data-gallery-open')),
      });
      loadInteractive();
      return;
    }
    const actionBtn = event.target.closest?.('[data-gallery-action]');
    if (actionBtn) {
      focusedSelectorRef.current = getControlSelector(actionBtn);
      setPendingAction({
        type: actionBtn.getAttribute('data-gallery-action'),
      });
      loadInteractive();
    }
  };

  if (InteractiveTable) {
    return (
      <div ref={containerRef}>
        <InteractiveTable
          headingId={headingId}
          initialAction={pendingAction}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onClick={handlePreviewClick}
      onPointerEnter={loadInteractive}
      onFocusCapture={loadInteractive}
    >
      {children}
    </div>
  );
}
