import clsx from "clsx";
import * as React from "react";

export interface IResponsiveWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function ResponsiveWrapper({
  children,
  className,
}: IResponsiveWrapperProps) {
  // return <div className={clsx("max-w-[90rem] mx-auto px-8", className)}>{children}</div>;
  return (
    <div
      className={clsx(
        "w-full max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8",
        className
      )}
    >
      {children}
    </div>
  );
}
