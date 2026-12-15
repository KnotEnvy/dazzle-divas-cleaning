import Image from 'next/image';
import { Scene, Piece } from '../../../components/motion/Scene';
import Cutout from '../../../components/inner/Cutout';
import { perVersion, tune } from '../../../components/inner/intensity';

/**
 * One of our own photos, drifting inside a square frame as it is read past.
 * tool: optional cutout (see inner/Cutout.js) leaning on the frame's lower corner.
 */
export default function RoomPhoto({ src, alt, sizes, objectPosition, tool, className = '' }) {
  return (
    <Scene as="div" mode="view" className={className} stageClassName="h-full">
      <div className="relative h-full overflow-hidden bg-slate-200">
        <Piece keys={[[0, { y: -2 }], [1, { y: 2 }]]} className="absolute -inset-y-[8%] inset-x-0">
          <Image src={src} alt={alt} fill quality={70} sizes={sizes} className="object-cover" style={{ objectPosition }} />
        </Piece>
      </div>
      {tool && (
        <Piece
          keys={tune([[0.12, { y: 10, r: perVersion(14, 20) }], [0.5, { y: 0, r: 0, e: 'out' }], [1, { y: -4, r: -6 }]])}
          className="absolute -bottom-10 right-[6%] w-[26%] max-w-40 lg:-right-8 lg:bottom-[-5%] lg:max-w-48"
        >
          <Cutout name={tool} sizes="12rem" />
        </Piece>
      )}
    </Scene>
  );
}
