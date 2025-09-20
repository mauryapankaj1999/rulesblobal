import Logo from "@/components/Logo";
import React, { useEffect } from "react";
import { RiCloseLargeFill } from "react-icons/ri";

function OffCanvas({
  open,
  setOpen,
  children,
  className,
  position = "left",
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
  children: React.ReactNode;
  className?: string;
  position?: string;
}) {
  useEffect(() => {
    // const preventScroll = (e: TouchEvent) => e.preventDefault();
    if (open) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      // document.body.addEventListener("touchmove", preventScroll, {
      //   passive: false,
      // });
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      // document.body.removeEventListener("touchmove", preventScroll);
    };
  }, [open]);

  return (
    <div
      className={`mobile-menu fixed transition-all duration-500 h-screen overflow-hidden z-[99999] w-full ${
        open ? "visible" : "invisible"
      }
      ${position == "left" ? "top-0  " : position == "bottom" ? "left-0 " : ""}
       ${open && position === "left" ? "left-0 " : ""}
       ${!open && position === "left" ? "left-[-100%] " : ""}
       ${open && position === "bottom" ? "bottom-0 " : ""}
    ${!open && position === "bottom" ? "bottom-[-100%] " : ""}
    `}
      //   style={{ height: "-webkit-fill-available" }}
    >
      <div
        className="backdrop absolute h-full w-full bg-[#ffffff40]"
        onClick={() => setOpen(false)}
      />
      <div
        className={`${className ? className : ""} ${
          position == "bottom"
            ? "!absolute bottom-0 !p-0 !overflow-hidden !bg-transparent h-max"
            : ""
        } h-[inherit] w-[22rem] sm:w-[25rem] bg-[#0a0a0a] shadow-[0px_0px_20px_0_#00000038]  px-[1pc] 2xl:px-[2pc] relative z-[999999]`}
      >
        {children}
      </div>
    </div>
  );
}

export const OffCanvasHeader = React.memo(
  ({
    className,
    setOpen,
  }: {
    className?: string;
    setOpen: (value: boolean) => void;
  }) => {
    return (
      <div
        className={`flex items-center justify-between gap-2 ${
          className ? className : ""
        }`}
      >
        <Logo className="!w-[200px]" />
        <RiCloseLargeFill onClick={() => setOpen(false)} />
      </div>
    );
  }
);

OffCanvasHeader.displayName = "OffCanvasHeader";

export default React.memo(OffCanvas);
