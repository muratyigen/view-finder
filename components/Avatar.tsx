import Image from "next/image";
import { clsx } from "clsx";

export default function Avatar({
  src,
  name,
  size = 32,
  className,
}: {
  src: string;
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-full ring-1 ring-ink-4",
        className
      )}
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={name}
        width={size}
        height={size}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
