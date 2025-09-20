"use client";
import Link from "next/link";
import React from "react";
import { CiPhone } from "react-icons/ci";
import { TfiEmail } from "react-icons/tfi";

export default function Footer() {
  return (
    <>
      {/* =========================================== */}
      <footer className="overflow-hidden footer bg-[#1f2732] text-white bg-[url('/images/footer-info-bg.png')]  rounded-tl-[60px] rounded-tr-[60px]">
        <div className="rounded-tl-[60px] text-[14px] rounded-tr-[60px] bg-[#1b1c1e] p-[30px] rsm:flex-col-reverse rsm:gap-2 flex justify-between items-center gap-4">
          <p className="text-[14px] text-center">
            © 2025 Rules Global. All rights reserved.
          </p>
          <ul className="flex gap-4 justify-center">
            <li>
              <Link
                href="tel:+919811999233"
                className="hover:text-yellow flex items-center gap-2"
              >
                <CiPhone className="yellow text-[18px]" />
                (+91)9811999233
              </Link>
            </li>
            <li>
              <Link
                href="mailto:contact@rulesglobal.com"
                className="hover:text-yellow flex items-center gap-2"
              >
                <TfiEmail className="yellow" />
                contact@rulesglobal.com
              </Link>
            </li>
          </ul>
          <ul className="flex gap-4 justify-center">
            <li>
              <Link href="/privacy-policy" className="hover:text-yellow ">
                Privacy Policy
              </Link>
            </li>
            <li>
              <span className="font-medium opacity-50">|</span>
            </li>
            <li>
              <Link href="/term-condition" className="hover:text-yellow ">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>
      </footer>

      {/* =========================================== */}
    </>
  );
}

{
  /* <div className="container mx-auto h-full relative">
          <div className="space-y-5 text-center mx-auto max-w-[600px] py-[5pc]">
            <h1 className="text-[160px] yellow  font-medium custom">Rules Global</h1>
            <p>
              Rules Sport Tech germinated as an idea to promote and create high
              quality Sports Initiatives, Tournaments and Events.
            </p>
            <SocialLinks className="items-center justify-center" />
            <p className="flex gap-2 justify-center items-baseline">
              <MdEmail /> contact@rulesglobal.com
            </p>
           
          </div>
        </div> */
}
