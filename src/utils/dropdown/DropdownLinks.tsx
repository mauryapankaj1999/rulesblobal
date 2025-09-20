import React from "react";

function DropdownLinks({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <ul className={`dropdown-links ${className || ""}`}>{children}</ul>;
}

export default React.memo(DropdownLinks);
