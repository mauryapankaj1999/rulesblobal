"use client";
import { PageBanner2 } from "@/components/PageBanner";
import CursorImage from "@/utils/CursorImage";
import { founder } from "@/utils/data";
import Image from "next/image";
import Link from "next/link";

import React, { useEffect, useRef } from "react";

function Page() {
  const founder_ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const initGSAP = async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;

      gsap.registerPlugin(ScrollTrigger);

      gsap.utils.toArray(".text-animation").forEach((el) => {
        const element = el as HTMLElement;
        gsap.set(element, {
          backgroundSize: "0% 100%",
        });

        gsap.to(element, {
          backgroundSize: "200% 100%",
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            markers: false,
          },
        });
      });

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    };

    initGSAP();
  }, []);

  return (
    <main>
      <PageBanner2 title="Our Founders" subtitle="Leadership" className="!mb-5" />
      <section className="mb-28">
        <div className="container mx-auto">
          <CursorImage ref={founder_ref}>
            <h5 className="bg-yellow leading-[30px] text-center  flex items-center justify-center h-[120px] w-[120px] rounded-full text-black font-semibold uppercase">
              View <br /> Details{" "}
            </h5>
          </CursorImage>
          <div
            className="grid grid-cols-2 rsm:gap-4 gap-6"
            ref={founder_ref}
            data-aos="fade-up"
          >
            {founder?.map((item, i) => {
              return (
                <Link
                  href={`/founder/${item.name}`}
                  key={i}
                  className={`block `}
                >
                  <div
                    className={`overflow-hidden group relative h-full bg-[#1a1a1a] rounded-2xl hover:scale-90 transition-all duration-500 `}
                  >
                    <Image
                      src={item.img}
                      height={1500}
                      width={1500}
                      className="w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[550px] xl:h-[700px] object-cover object-bottom rounded-lg group-hover:opacity-20 transition-all duration-500"
                      alt={"home_banner_img"}
                    />
                    <div className="space-y-2 w-full absolute z-4 left-[50%] bottom-[13%] translate-x-[-50%] text-center opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:bottom-[50%] group-hover:translate-x-[-50%] transition-all duration-500 ">
                      <h4 className={`!mb-0 poppins font-semibold`}>
                        {item.name}
                      </h4>
                      {/* <p className="yellow text-sm">
                        <i>{item.designation}</i>
                      </p> */}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Page;
