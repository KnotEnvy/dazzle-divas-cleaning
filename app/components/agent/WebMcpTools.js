'use client';

// Registers the read-only agent tools (app/lib/agent-tools.mjs) with WebMCP
// in browsers that have it. Mounted once in app/layout.js; renders nothing.
// Browsers without WebMCP never download the tools: they are imported only
// after the feature check, when the page is idle after hydration.
import { useEffect } from 'react';
import { webMcpAvailable } from '../../lib/webmcp-adapter.mjs';

export default function WebMcpTools() {
  useEffect(() => {
    if (!webMcpAvailable()) return undefined;
    const controller = new AbortController();
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1));
    const cancelIdle = window.cancelIdleCallback || clearTimeout;
    const handle = idle(() => {
      Promise.all([import('../../lib/agent-tools.mjs'), import('../../lib/webmcp-adapter.mjs')])
        .then(([{ tools }, { registerTools }]) => {
          if (!controller.signal.aborted) registerTools(tools, controller.signal);
        })
        .catch(() => {});
    });
    return () => {
      cancelIdle(handle);
      controller.abort();
    };
  }, []);
  return null;
}
