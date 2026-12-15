import Image from 'next/image';
import { Piece, Scene } from '../../components/motion/Scene';

// The house keys, hung from the top edge of the band. They swing as it scrolls by.
export default function Keys() {
  return (
    <Scene as="div" mode="view" aria-hidden="true" className="pointer-events-none !absolute inset-y-0 right-0 w-full md:w-1/2" stageClassName="h-full">
      <Piece
        keys={[[0, { r: 26 }], [0.3, { r: -17, e: 'io' }], [0.5, { r: 10, e: 'io' }], [0.68, { r: -5, e: 'io' }], [0.84, { r: 2, e: 'io' }], [1, { r: 0, e: 'io' }]]}
        className="absolute -top-6 right-[4%] w-[15rem] md:right-[8%] md:w-[min(27rem,30vw)]"
        style={{ transformOrigin: '64% 2%' }}
      >
        <Image src="/images/story/pieces/clean-keys.webp" alt="" width={900} height={819} sizes="(min-width: 768px) 30vw, 240px" className="h-auto w-full" />
      </Piece>
    </Scene>
  );
}
