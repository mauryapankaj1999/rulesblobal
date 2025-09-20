"use client";

import { PageBanner2 } from "@/components/PageBanner";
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
      <PageBanner2 title="Project 1" subtitle="Featured Work" />
      {/* about */}
      <section className="mb-28" id="about">
        <div className="container mx-auto">
          <div className="grid grid-cols-5 gap-5">
            <div className="col-span-2">
              <div className="" data-aos="fade-up">
                <h1 className="text-[90px] leading-[90px]  shoulder font-medium text-animation">
                  About the <br /> Project
                </h1>
              </div>
            </div>
            <div className="col-span-3">
              <p className="text-[19px] text-animation">
                Whole every miles as tiled at seven or. Wished he entire esteem
                mr oh by. Possible bed you pleasure civility boy elegance ham.
                He prevent request by if in pleased. Picture too and concern has
                was comfort. Ten difficult resembled eagerness nor. Same park
                bore on be. Warmth his law design say are person. Welcomed
                humoured rejoiced.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Page;
