import { IMedia } from "@/services/media.service";
import { generateFilePath } from "@/services/url.service";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function MediaCards({
  item,
  i,
  isMediaPage = false,
}: {
  item: IMedia;
  i: number;
  isMediaPage?: boolean;
}) {
  return (
    <div
      data-aos={i % 2 === 0 ? "fade-right" : "fade-left"}
      className={`bg-[#1a1a1a] rounded-2xl p-[1pc] border flex items-center gap-4 ${
        isMediaPage
          ? "lg:p-[2pc]"
          : "rsm:min-w-[350px] rlg:min-w-[450px] sm:p-[2pc]"
      } `}
    >
      {(item.img || item.imgLink) && (
        <div className="h-full w-[100px] sm:w-[150px]">
          <Image
            src={item.img ? generateFilePath(item.img) : item.imgLink || ""}
            height={500}
            width={500}
            alt=""
            className="h-full w-full object-cover object-top rounded-2xl aspect-[3/2]"
          />
        </div>
      )}
      <div className="space-y-3 flex-1">
        <h6 className="tracking-[1px] text-[17px] !mb-0 uppercase">
          {item.source}
        </h6>
        <p className="!mb-0 rsm:!text-[16px] !text-[18px] line-clamp-3">
          {item.headline}
        </p>
        <Link
          href={item.link as string}
          target="_blank"
          className="block h-full text-sm yellow underline uppercase"
        >
          Read More
        </Link>
      </div>
    </div>
  );
}

export default MediaCards;
