"use client";
import LetsConnect from "@/components/LetsConnect";
import { PageBanner2 } from "@/components/PageBanner";
import { gallery } from "@/utils/data";
import { Heading3 } from "@/utils/Headings";
import { gallery6 } from "@/utils/images";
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
    <main className="">
      <PageBanner2
        className="rsm:!mb-5 !mb-10"
        title="About Us"
        subtitle="Our Story"
      />
      <section className=" pb-28" id="about">
        <div className="container mx-auto">
          <div className="founder-sec">
            <div className={`grid grid-cols-10 r2xl:gap-8`}>
              <div className="col-span-12 xl:col-span-5 order-2 xl:order-1">
                <div data-aos="fade-right" className="2xl:w-[80%]">
                  <div className="space-y-2 md:space-y-4 ">
                    <p className="rsm:text-[20px] text-[24px] sm:leading-[32px]">
                      With 60+ (combined) years of expertise in planning and
                      executing big ticket and sports events, Rules Global is a
                      pioneer in sports innovation and excellence.
                    </p>
                    <p className="rsm:text-[20px] text-[24px] sm:leading-[32px]">
                      We are a dynamic sports management company dedicated to
                      transforming the sporting landscape through the
                      organization of high-quality, engaging, and rewarding
                      tournaments and leagues.
                    </p>
                    <p className="rsm:text-[20px] text-[24px] sm:leading-[32px]">
                      Our focus is on unlocking potential in underserved markets
                      -- creating platforms that not only showcase emerging
                      talent but also drive community participation and
                      development.
                    </p>
                    <p className="rsm:text-[20px] text-[24px] sm:leading-[32px]">
                      Fueled by a passion for sports and a vision to build
                      enduring intellectual properties (IPs), our initiatives
                      resonate deeply with both fans and players.By harnessing
                      the power of cutting-edge technology, we deliver
                      data-driven solutions that elevate team and player
                      performance, enhance fan engagement, and optimize event
                      operations.
                    </p>
                    <p className="rsm:text-[20px] text-[24px] sm:leading-[32px]">
                      As part of our global vision, Rules Global proudly owns
                      and is spreadheadling the launch of European T20 Premier
                      League (ETPL) -- an ICC-backed, ground breaking
                      franchise-based cricket league set to redefine the sport's
                      presence and popularity across Europe.
                    </p>
                  </div>
                </div>
              </div>
              <div className={`col-span-12 xl:col-span-5 order-1 xl:order-2`}>
                <div className="sticky top-28">
                  <Image
                    alt=""
                    src={gallery6}
                    className={`w-full object-cover h-[300px] md:h-[400px] lg:h-[500px] xl:h-[90vh] object-bottom rounded-2xl bg-[#1a1a1a]`}
                  />
                </div>
              </div>
            </div>
            {/* <div className="text-center mt-28">
              <p className="rsm:text-[20px] text-[24px]" data-aos="fade-up">
                Fueled by a passion for sports and a vision to build enduring
                intellectual properties (IPs), our initiatives resonate deeply
                with both fans and players.By harnessing the power of
                cutting-edge technology, we deliver data-driven solutions that
                elevate team and player performance, enhance fan engagement, and
                optimize event operations.As part of our global vision, Rules
                Global proudly owns and is spreadheadling the launch of European
                T20 Premier League (ETPL) -- an ICC-backed, ground breaking
                franchise-based cricket league set to redefine the sport's
                presence and popularity across Europe.
              </p>
            </div> */}
          </div>
        </div>
      </section>

      <section className="mb-28">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-16 items-start">
            <div
              className="bg-cream rounded-xl p-[3pc] text-black"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <h2 className={`text-[40px]`}>Our Mission</h2>
              <p className="text-[18px]">
                Design and deliver top-tier sports initiatives and tournaments
                that elevate performance and foster unity. Collaborate with
                partners on inclusive, sustainable events with lasting impact.
              </p>
            </div>
            <div
              className="bg-cream rounded-xl p-[3pc] text-black"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <h2 className={`text-[40px]`}>Our Vission</h2>
              <p className="text-[18px]">
                Empower communities worldwide through unforgettable, elite-level
                sports experiences. Inspire athletes and fans by setting the
                gold standard for event quality and impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-0">
        <div className="container mx-auto">
          <Heading3
            title="Showcasing Our Journey"
            link="/gallery"
            className="lg:!w-full"
          />
        </div>
        <ul className="grid grid-cols-3 gap-1">
          {Array(6)
            .fill(0)
            .map((_, i) => {
              return (
                <li className={`col-span-1`} key={i} data-aos="fade-up">
                  <Link href="/gallery">
                    <Image
                      alt=""
                      src={gallery[i * 2 + 2]}
                      className="w-full h-[150px] sm:h-[250px] md:h-[300px] lg:h-[400px] xl:h-[500px] object-cover"
                    />
                  </Link>
                </li>
              );
            })}
        </ul>
      </section>
      <LetsConnect />
    </main>
  );
}

export default Page;
