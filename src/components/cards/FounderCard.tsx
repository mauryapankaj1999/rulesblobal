import { IFounder } from "@/utils/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function FounderCard({
  item,
  className = "",
  height = "",
}: {
  item: IFounder;
  className?: string;
  height?: string;
}) {
  return (
    <Link href={`/founder/${item.name}`} className={`block ${className}`}>
      <div className="overflow-hidden group relative h-full bg-[#1a1a1a] rounded-md sm:rounded-lg">
        <Image
          src={item.img}
          height={1500}
          width={1500}
          className={`w-full ${height} h-[250px] sm:h-[400px] md:h-[450px] lg:h-[500px] xl:h-[450px] object-cover object-top rounded-md sm:rounded-lg group-hover:opacity-20 transition-all duration-500`}
          alt={"home_banner_img"}
        />
        <div className="space-y-2 w-full absolute z-4 left-[50%] bottom-[12%] translate-x-[-50%] text-center opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:bottom-[50%]  transition-all duration-500 ">
          <h4 className={`!mb-0 poppins font-semibold`}>{item.name}</h4>
          {/* <p className="yellow text-sm">
                        <i>{item.designation}</i>
                      </p> */}
        </div>
      </div>
    </Link>
  );
}

export default FounderCard;
