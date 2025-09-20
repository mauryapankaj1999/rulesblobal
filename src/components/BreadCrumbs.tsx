import React from "react";
import { FaAngleRight } from "react-icons/fa";

function BreadCrumbs({
  navigation,
  className,
}: {
  navigation?: string[];
  className?: string;
}) {
  return (
    <ul
      className={`bread-crumbs text-[14px] flex items-center gap-2  ${
        className || ""
      }`}
    >
      <li className="underline font-medium">Home</li>
      <li>
        <FaAngleRight />
      </li>
      {navigation &&
        navigation.length > 0 &&
        navigation.map((nav, i) => (
          <React.Fragment key={i}>
            <li>{nav}</li>
            <li className="last:hidden">
              <FaAngleRight />
            </li>
          </React.Fragment>
        ))}
    </ul>
  );
}

export default React.memo(BreadCrumbs);
