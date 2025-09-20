import React from "react";
import { IoIosArrowDown } from "react-icons/io";

function DropdownBtn({
  children,
  className,
  arrow,onClick
}: {
  children: React.ReactNode;
  className?: string;
  arrow?: boolean;
 onClick?: React.MouseEventHandler<HTMLDivElement>;
}) {
  return (
    <div
      className={`dropdown-btn ${className || ""} ${
        arrow ? "flex items-center gap-1" : ""
      }`}
      onClick={onClick}
    >
      {children}
      {arrow && <IoIosArrowDown className="down-icon" />}
    </div>
  );
}

export default React.memo(DropdownBtn);
