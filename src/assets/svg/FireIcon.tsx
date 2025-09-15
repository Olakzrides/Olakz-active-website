import * as React from "react";

export interface IFireIconProps {
  width?: string;
  height?: string;
}

export function FireIcon({ width, height }: IFireIconProps) {
  return (
    <svg
      width={width ?? "10"}
      height={height ?? "15"}
      viewBox="0 0 10 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.25564 14.3359C6.95178 13.3064 7.01593 12.1945 6.44808 11.0002C6.29017 11.6409 6.00131 12.0298 5.58148 12.1669C5.97134 11.0535 5.64557 9.85058 4.60413 8.55818C4.58165 9.89299 4.26088 10.8653 3.64179 11.4752C2.78894 12.3146 2.79898 13.2619 3.67187 14.3171C0.0483306 12.3888 -0.462888 9.80248 2.13816 6.55834C2.29949 7.34206 2.69042 7.82323 3.31101 8.00184C2.63456 5.13127 3.34629 2.68534 5.44618 0.664062C5.45908 5.14972 6.83461 5.54842 8.57376 7.55072C10.4515 9.95358 9.34802 12.7265 6.25564 14.3359Z"
        fill="url(#paint0_linear_483_123761)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_483_123761"
          x1="9.19848"
          y1="4.41639"
          x2="1.19901"
          y2="12.4159"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#EF3E3D" />
          <stop offset="1" stopColor="#FFC828" />
        </linearGradient>
      </defs>
    </svg>
  );
}
