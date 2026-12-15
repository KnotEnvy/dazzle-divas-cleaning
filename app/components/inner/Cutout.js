import Image from 'next/image';
import pieces from '../../../public/images/story/pieces/manifest.json';
import scene from '../../../public/images/story/scene/manifest.json';

/**
 * A cutout from public/images/story, sized from its manifest so it never shifts.
 * name: 'clean-keys' (pieces) or 'scene/lighthouse'. sizes: the rendered width.
 * Decorative by definition, so alt is always empty.
 */
export default function Cutout({ name, sizes, className = '', shadow = true, ...rest }) {
  const inScene = name.startsWith('scene/');
  const file = `${inScene ? name.slice(6) : name}.webp`;
  const { width, height } = inScene ? scene.files[file] : pieces[file];
  return (
    <Image
      src={`/images/story/${inScene ? 'scene' : 'pieces'}/${file}`}
      alt=""
      width={width}
      height={height}
      sizes={sizes}
      quality={70}
      draggable={false}
      className={`pointer-events-none h-auto w-full select-none ${shadow ? 'drop-shadow-[0_22px_22px_rgb(15_23_42_/_0.28)]' : ''} ${className}`}
      {...rest}
    />
  );
}
