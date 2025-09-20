import React from "react";

function Dropdown({
  children,
  className,
  hover, //show dropdown content on hover
  onClick,
  show, //show dropdown content on click
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  show?: boolean;
}) {
  return (
    <div
      className={`dropdown ${className || ""} ${hover ? "on-hover" : ""} ${
        show ? "show" : ""
      }`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export default React.memo(Dropdown);
