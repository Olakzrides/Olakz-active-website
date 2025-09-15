import * as React from "react";

export interface ICarouselNextIconProps {
  size?: string;
  onClick?: () => void;
  className?: string;
}

export function CarouselNextIcon({
  size,
  onClick,
  className,
}: ICarouselNextIconProps) {
  return (
    <svg
      className={className}
      onClick={() => onClick && onClick()}
      width={size ?? "52"}
      height={size ?? "52"}
      viewBox="0 0 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="52" height="52" rx="26" fill="black" />
      <path
        d="M28.2275 31.5625L33.7917 25.9983L28.2275 20.4342"
        stroke="white"
        strokeWidth="1.6"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.208 26H33.6355"
        stroke="white"
        strokeWidth="1.6"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
