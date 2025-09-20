import Link from "next/link";
import React, { memo } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { IoLogoPinterest } from "react-icons/io";

function SocialLinks({
  className,
  animation,
}: {
  className?: string;
  animation?: string;
}) {
  return (
    <ul
      className={`flex gap-3 ${className ? className : ""}`}
      data-aos={animation}
    >
      <li>
        <Link
          href="https://www.facebook.com/wooadventures"
          target="_blank"
          className="group hover:text-[#008cff]"
        >
          <FaFacebookF />
        </Link>
      </li>
      <li>
        <Link
          href="https://www.instagram.com/wooadventures/"
          target="_blank"
          className="group hover:text-[#008cff]"
        >
          <AiFillInstagram />
        </Link>
      </li>
      <li>
        <Link
          href="https://www.youtube.com/wooadventures"
          target="_blank"
          className="group hover:text-[#008cff]"
        >
          <FaYoutube />
        </Link>
      </li>
      <li>
        <Link
          href="https://in.pinterest.com/wooadventure/"
          target="_blank"
          className="group hover:text-[#008cff]"
        >
          <IoLogoPinterest />
        </Link>
      </li>
      <li>
        <Link
          href="https://x.com/wooadventures"
          target="_blank"
          className="group hover:text-[#008cff]"
        >
          <FaTwitter />
        </Link>
      </li>
      <li>
        <Link
          href="https://in.linkedin.com/company/wooadventures"
          target="_blank"
          className="group hover:text-[#008cff]"
        >
          <FaLinkedinIn />
        </Link>
      </li>
    </ul>
  );
}

export default memo(SocialLinks);
