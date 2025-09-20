import React from "react";

function DropdownContent({
  children,
  className,
  rightPosition,
  isStatic,
}: {
  children: React.ReactNode;
  className?: string;
  rightPosition?: boolean;
  isStatic?: boolean;
}) {
  return (
    <div
      className={`dropdown-content ${className || ""} ${
        rightPosition ? "right-0" : ""
      } ${isStatic ? "!static" : ""}`}
    >
      {children}
    </div>
  );
}

export default React.memo(DropdownContent);
