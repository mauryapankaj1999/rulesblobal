import React from "react";
import { logo } from "@/utils/images";
import Image from "next/image";
import Link from "next/link";

function Logo({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Link href="/">
      <div
        className={`relative w-[150px] sm:w-[200px] lg:w-[250px] h-[50px] logo custom ${
          className || ""
        }`}
        style={style}
      >
        <Image
          src={logo}
          alt="mainlogo"
          fill
          style={{ objectFit: "contain", objectPosition: "left" }}
          priority
        />
      </div>
    </Link>
  );
}

export default React.memo(Logo);
