import type { CSSProperties } from "react";

interface OrnamentalFrameProps {
  className?: string;
  style?: CSSProperties;
  "data-reveal"?: boolean | string;
}

export function OrnamentalFrame({
  className = "",
  style,
  "data-reveal": dataReveal,
}: OrnamentalFrameProps) {
  return (
    <div
      aria-hidden="true"
      data-reveal={dataReveal}
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={style}
    >
      {/* Outer solid border matching Figma #41:681 */}
      <div className="absolute inset-x-[2.3%] inset-y-[6.9%] border-[3px] border-white sm:border-[5px] lg:border-[8px] xl:border-[10px]" />
      {/* Inner dotted border matching Figma #41:682 */}
      <div className="absolute inset-x-[4.5%] inset-y-[3.4%] border-[3px] border-dotted border-white sm:border-[5px] lg:border-[8px] xl:border-[10px]" />
    </div>
  );
}
