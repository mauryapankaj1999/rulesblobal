"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { FaBarsStaggered } from "react-icons/fa6";
import { breakpoints, headerMenu } from "@/utils/data";
import { usePathname } from "next/navigation";
import OffCanvas, { OffCanvasHeader } from "@/utils/OffCanvas";
import { useWindowWidth } from "@/hooks/useWindowWidth";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [toggleMenu, setToggleMenu] = useState(false);
  const width = useWindowWidth();
  const pathname = usePathname();
  const notFixedHeader = [
    "/project",
    "/media",
    "/founder",
    "/about",
    "/services",
    "/gallery",
    "/contact",
    "/team",
    "/term-condition",
    "/privacy-policy",
  ];

  const isInNotFixedHeader = notFixedHeader.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );

  useEffect(() => {
    if (window && typeof window !== "undefined") {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 120);
      };

      window.addEventListener("scroll", handleScroll);

      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }
  }, []);

  // console.log(pathname, "pathname");

  return (
    <>
      {/* ==================================== MENU =============================================== */}
      <header
        className={`header w-full top-0 z-[99]
    ${
      width > breakpoints.sm
        ? isScrolled ||
          (!isInNotFixedHeader && pathname !== "/") ||
          isInNotFixedHeader
          ? "sticky bg-[#0a0a0a]"
          : "absolute bg-transparent"
        : pathname === "/"
        ? "absolute bg-transparent"
        : "static bg-[#0a0a0a]"
    }
    transition duration-200 ease-in-out`}
      >
        <div className={`px-[2pc] rsm:px-[1pc]`}>
          <div className="flex items-center justify-between gap-[1pc] py-6">
            <div className={` text-center ${isScrolled ? "" : "text-white"}`}>
              <Logo
                style={
                  !isScrolled && width > breakpoints.sm
                    ? { filter: "grayscale(4) brightness(4.5)" }
                    : {}
                }
              />
            </div>
            <div
              className={`toggle flex items-center gap-2 text-white lg:hidden transition-all duration-300 z-[999]  ${
                isScrolled && width <= breakpoints.sm
                  ? "fixed bg-[#0a0a0a] right-5 top-5 py-2 px-4 rounded-md text-[12px]"
                  : ""
              }`}
            >
              Menu
              <FaBarsStaggered
                // className="text-[20px]"
                onClick={() => setToggleMenu(!toggleMenu)}
              />
            </div>
            <ul
              className={`menu-links gap-[2pc] 2xl:gap-[4pc] items-center text-[24px] hidden lg:flex shoulder ${
                !isScrolled && isInNotFixedHeader ? "text-white" : ""
              }`}
            >
              {headerMenu.map((item, index) => {
                const isActive =
                  item.link === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.link);

                return (
                  <li key={index}>
                    <Link
                      href={item.link}
                      className={`${
                        isActive
                          ? "border-b-[2px] border-yellow"
                          : "line-hover-effect"
                      } font-medium py-3 uppercase tracking-[1px]`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="!hidden lg:!block">
              <Link href="/contact" className={`btn btn-white btn-hover-1 `}>
                <span className="relative z-10">Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
        {/* =================================================================================== */}
      </header>
      {/* ============================ Mobile Menu =========================================  */}
      <MobileMenu toggleMenu={toggleMenu} setToggleMenu={setToggleMenu} />
    </>
  );
}

const MobileMenu = ({
  toggleMenu,
  setToggleMenu,
}: {
  toggleMenu: boolean;
  setToggleMenu: (value: boolean) => void;
}) => {
  return (
    <OffCanvas open={toggleMenu} setOpen={setToggleMenu}>
      <div className="space-y-8 min-h-full">
        <ul className="flex flex-col justify-evenly text-[14px]">
          <li className="">
            <OffCanvasHeader setOpen={setToggleMenu} />
          </li>
          {headerMenu.map((item, index) => (
            <li
              key={index}
              className="py-4 hover:bg-[#fcaf17] hover:text-black"
              onClick={() => setToggleMenu(false)}
            >
              <Link href={item.link} className={`flex items-center gap-2 `}>
                <span>&gt;</span>
                {item.name}
              </Link>
            </li>
          ))}
          <li
            className="py-4 hover:bg-[#fcaf17] hover:text-black"
            onClick={() => setToggleMenu(false)}
          >
            <Link href="/contact" className={`flex items-center gap-2 `}>
              <span>&gt;</span>
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </OffCanvas>
  );
};
