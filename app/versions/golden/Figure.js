import { Scene, Piece } from '../../components/motion/Scene';

/**
 * A magazine-size figure. Each character rises out of the baseline in turn and
 * then stays put. Assistive tech and crawlers get the figure as one string.
 */
export default function Figure({ children: text, className = '' }) {
  const keys = (i) => [
    [0.01 + i * 0.01, { y: 108 }],
    [0.11 + i * 0.01, { y: 0, e: 'out' }],
  ];
  return (
    <div className={`stat-number tracking-[-0.045em] text-slate-900 ${className}`}>
      <span className="sr-only">{text}</span>
      <Scene as="div" mode="view" aria-hidden="true" stageClassName="flex w-max whitespace-pre -mb-[0.08em] pb-[0.08em] pr-[0.06em] leading-[0.92] [overflow-x:visible] [overflow-y:clip]">
        {[...text].map((char, i) => (
          <Piece key={i} as="span" className="block" keys={keys(i)}>{char}</Piece>
        ))}
      </Scene>
    </div>
  );
}
