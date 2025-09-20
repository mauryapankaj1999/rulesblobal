"use client";
import { PageBanner2 } from "@/components/PageBanner";
import { gallery } from "@/utils/data";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";

function Page() {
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
      <PageBanner2 title="Projects" subtitle="Featured Work" className="!mb-5" />

      <section className=" pb-28">
        <div className="container mx-auto">
       
          <ul className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
            {Array(9)
              .fill(0)
              .map((_, i) => {
                return (
                  <li className={`col-span-1`} key={i} data-aos="fade-up">
                    <Link href={`/project/0`} className="relative block  ">
                      <Image
                        alt=""
                        src={gallery[i]}
                        className="h-[250px] sm:h-[300px] md:h-[250px] lg:h-[300px] xl:h-[400px] w-full object-cover hover:rounded-2xl hover:scale-[0.97] transition-all duration-300 ease-in-out"
                      />
                      <div className="mt-4 text-center">
                        <p className="!mb-0 sm:text-[20px]  sm:font-medium  text-animation">
                          Rules global is in news
                        </p>
                      </div>
                    </Link>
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
