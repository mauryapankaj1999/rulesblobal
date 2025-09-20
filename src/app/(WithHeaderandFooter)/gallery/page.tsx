"use client";
import { PageBanner2 } from "@/components/PageBanner";
import { useWindowWidth } from "@/hooks/useWindowWidth";
import { breakpoints, heights, Mobileheights } from "@/utils/data";
import {
  dhiraj1,
  dhiraj2,
  dhiraj3,
  dhiraj4,

  gallery11,
  gallery12,
  gallery13,
  gallery14,
  gallery2,

  gallery4,
  gallery5,
  gallery6,
  gallery7,
  gallery8,
  gallery9,

  media_10,
  media_2,
  media_4,
  media_5,
  media_6,
  media_7,
  media_8,
  media_9,
  moment1,
  moment2,
  moment3,
  moment4,
  ourexcellence,
  priyanka1,
  priyanka2,
  priyanka3,
  priyanka4,
  media_11,
  media_12,
  media_13,
  media_14,
} from "@/utils/images";
import Image from "next/image";
import React from "react";

function Page() {
  const width = useWindowWidth();
  return (
    <main className="">
      <PageBanner2 title="Our Journey" subtitle="In Pics" />
      <section className="pb-28">
        <div className="container mx-auto">
          <ul className="columns-2 md:columns-3 gap-4" data-aos="fade-up">
            {[
              gallery6,
              gallery4,
              gallery5,
              gallery8,
              gallery9,
              gallery12,
              gallery13,
              moment1,
              moment2,
              moment3,
              moment4,
              ourexcellence,
              dhiraj1,
              dhiraj2,
              dhiraj3,
              dhiraj4,
              priyanka1,
              priyanka3,
              gallery14,
              media_11,
              media_14,
              priyanka4,
              media_12,
              media_13,
              priyanka2,
              gallery2,
              gallery7,
              media_4,
              media_10,
              media_2,
              media_8,
              media_6,
              media_5,
              media_9,
              media_7,
              gallery11,
            ].map((item, i) => {
              const getHeight =
                width < breakpoints.md ? Mobileheights : heights;

              const randomHeight =
                getHeight[Math.floor(Math.random() * getHeight.length)];
              return (
                <li
                  className="mb-4 break-inside-avoid relative rounded-lg"
                  key={i}
                  data-aos="fade-up"
                >
                  <div
                    style={{
                      backgroundImage: `url(${item.src})`,
                      filter: "brightness(0.5) blur(2px)",
                    }}
                    className="absolute h-full w-full bg-cover bg-no-repeat top-0 left-0 rounded-lg z-[-1]"
                  ></div>
                  <Image
                    src={item}
                    height={1500}
                    width={1500}
                    className={`w-full object-contain rounded-lg ${randomHeight}`}
                    alt={`tour_image_${i}`}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}

export default Page;
