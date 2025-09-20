"use client";
import { PageBanner2 } from "@/components/PageBanner";
import { gallery14 } from "@/utils/images";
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
    <main className="">
      <PageBanner2
        subtitle="Meet Our Team"
        title="Our Team"
        className="!mb-5"
      />
      {/* ========================= */}
      <section
        id="about"
        className=" pb-28 before:bg-[url('/designs/bg_1.png')] bg before:!bg-right before:!opacity-10"
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
            {Array(10)
              .fill(0)
              .map((_, i) => {
                return (
                  <div key={i} data-aos="fade-up">
                    <div className="overflow-hidden h-full border border-[#ffffff60] hover:border-white transition-all duration-300 rounded-lg p-2">
                      <Image
                        src={gallery14}
                        height={1500}
                        width={1500}
                        className="w-full h-[180px] sm:h-[300px] md:h-[250px] lg:h-[300px] xl:h-[300px] object-cover rounded-lg"
                        alt={"home_banner_img"}
                      />
                      <div className="mt-5">
                        <h5 className={`poppins font-semibold rsm:text-[18px]`}>
                          Employee {i + 1}
                        </h5>
                        <p className="rsm:text-[15px]">Developer</p>
                        {/* <Btn1 text="Read More" /> */}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </section>{" "}
    </main>
  );
}

export default Page;
