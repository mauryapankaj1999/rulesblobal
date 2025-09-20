import React from "react";

function Badge({
  children,
  className,
  text,
}: {
  children: React.ReactNode;
  className?: string;
  text: string | number;
}) {
  return (
    <div className="relative w-max">
      {children}
      <div
        className={`${
          className || ""
        } bg-[#ff0000] h-4 w-4 rounded-full absolute top-[-7px] right-[-7px] text-white text-[8px] flex justify-center items-center`}
      >
        {text}
      </div>
    </div>
  );
}

export default React.memo(Badge);
