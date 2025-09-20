import React from "react";

function DropdownItem({
  children,
  className,
  icon,
  onClick,onMouseOver
}: {
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  onMouseOver?: () => void;
}) {
  return (
    <li
      className={`dropdown-item ${icon ? "flex items-center gap-3" : ""} ${
        className || ""
      }`}
      onClick={onClick}
      onMouseOver={onMouseOver}
    >
      {icon} {children}
    </li>
  );
}

export default React.memo(DropdownItem);
