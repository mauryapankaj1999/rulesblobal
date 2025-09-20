"use client";
import { PageBanner2 } from "@/components/PageBanner";
import { service } from "@/utils/data";
import Image from "next/image";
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
    <main className="overflow-x-hidden">
      <PageBanner2 title="Our Services" subtitle="What We Do Best" />
      <section
        id="about"
        className=" pb-28 before:bg-[url('/designs/bg_1.png')] bg before:!bg-right before:!opacity-10"
      >
        <div className="container-fluid mx-auto">
          <ul className="rmd:space-y-24 space-y-10">
            {service.map((item, i) => {
              return (
                <li key={i} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className={`${i % 2 == 0 ? "" : "md:order-2"}`}>
                    <Image
                      src={item.img}
                      alt=""
                      className="w-full object-cover h-[300px] md:h-[500px] rounded-xl"
                      data-aos={i % 2 == 0 ? "fade-right" : "fade-left"}
                    />
                  </div>
                  <div
                    className={`rmd:!p-0 p-[2pc]`}
                    data-aos={i % 2 == 0 ? "fade-left" : "fade-right"}
                  >
                    <div className="hidden lg:flex mb-4 icon bg-yellow h-[90px] w-[90px] items-center justify-center rounded-full text-black text-[33px]">
                      {item.icon}
                    </div>
                    <h2 className=" !block text-[48px] rsm:text-[30px]">
                      {item.name}
                    </h2>
                    <p className="md:text-[19px] !block">{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>{" "}
    </main>
  );
}

export default Page;
