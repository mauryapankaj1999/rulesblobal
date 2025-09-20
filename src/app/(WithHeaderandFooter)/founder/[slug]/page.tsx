"use client";
import FounderCard from "@/components/cards/FounderCard";
import { PageBanner2 } from "@/components/PageBanner";
import { founder, founderBreakpoints } from "@/utils/data";
import { Heading3 } from "@/utils/Headings";
import { img_avatar } from "@/utils/images";
import Image, { StaticImageData } from "next/image";
import { useParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

function Page() {
  const { slug } = useParams();
  const decodedSlug = decodeURIComponent((slug as string) ?? "");
  const founder_ref = useRef<HTMLDivElement | null>(null);

  const [data, setData] = useState<
    | {
        name: string;
        img: StaticImageData;
        designation: string;
        imgArr: StaticImageData[];
        text: string;
        additionalText?: string;
      }
    | undefined
  >(undefined);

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

  useEffect(() => {
    if (decodedSlug) {
      const found = founder.find((data) => data?.name === decodedSlug);
      console.log(found, "founder", decodedSlug);
      setData(found);
    }
  }, [decodedSlug]);

  return (
    <main>
      <PageBanner2 className="!mb-4" title={data?.name} subtitle="Leadership" />
      <section className=" pb-28" id="about">
        <div className="container mx-auto">
          <div className="founder-sec">
            <div className={`grid grid-cols-10 r2xl:gap-8`}>
              <div className="col-span-12 lg:col-span-5 order-2 lg:order-1">
                <div data-aos="fade-right" className="2xl:w-[80%]">
                  <div
                    className="text"
                    dangerouslySetInnerHTML={{ __html: data?.text ?? "" }}
                  />
                </div>
              </div>
              <div className={`col-span-12 lg:col-span-5 order-1 lg:order-2`}>
                <div className="sticky top-28">
                  <Image
                    alt=""
                    src={data?.img ?? img_avatar}
                    className={`w-full object-cover h-[400px] md:h-[500px] sm:w-[400px] lg:w-full lg:h-[500px] xl:h-[90vh] object-top rounded-2xl bg-[#1a1a1a]`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-28">
        <div className="container-fluid mx-auto">
          {data?.imgArr && data?.imgArr.length > 0 && (
            <Swiper
              modules={[Autoplay, Navigation]}
              slidesPerView={5}
              spaceBetween={20}
              speed={2000}
              loop
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
              }}
              navigation
              className="!pt-[4pc]"
              data-aos="fade-up"
              breakpoints={founderBreakpoints}
            >
              {data?.imgArr?.map((img, i) => {
                return (
                  <SwiperSlide key={i}>
                    <Image
                      src={img}
                      height={1500}
                      width={1500}
                      className="w-full h-[300px] sm:h-[300px] md:h-[350px] object-cover rounded-lg hover:scale-90 transition-all duration-300"
                      alt={"home_banner_img"}
                    />
                  </SwiperSlide>
                );
              })}
            </Swiper>
          )}
        </div>
      </section>

      <section className="mb-28">
        <div className="container mx-auto">
          <Heading3 title="Co-Founders" />
          <div
            className="flex rlg:overflow-x-scroll rlg:pb-3 lg:grid grid-cols-3 gap-4"
            ref={founder_ref}
            data-aos="fade-up"
          >
            {founder
              ?.filter((item) => item.name !== data?.name)
              ?.map((item, i) => (
                <FounderCard height="rlg:!h-[400px]" className="rlg:min-w-[350px]" item={item} key={i} />
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Page;
