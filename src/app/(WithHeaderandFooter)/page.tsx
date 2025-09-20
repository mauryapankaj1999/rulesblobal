"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  gallery13,
  gallery14,
  gallery2,
  gallery4,
  gallery5,
  gallery8,
  gallery9,
  media_11,
  media_13,
  media_7,
  moment1,
  moment2,
  shape1,
  shape2,
  shoot,
} from "../../utils/images";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import {
  breakpoints,
  founder,
  homeSwiperBreakpoints,
  projects,
  service,
} from "../../utils/data";
import Link from "next/link";
import { DownArrow, Quote, ScrollDown } from "@/components/svg";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import { Heading1, Heading2, Heading3 } from "@/utils/Headings";
import { Btn1 } from "@/utils/button";
import Modal from "@/utils/Modal/Modal";
import LetsConnect from "@/components/LetsConnect";
import FounderCard from "@/components/cards/FounderCard";
import MediaCards from "@/components/cards/MediaCards";
import { useWindowWidth } from "@/hooks/useWindowWidth";
import {  useMediaAll } from "@/services/media.service";

export default function Page() {
  const width = useWindowWidth();
  const { data: media } = useMediaAll();
  const zoom_in_animation = useRef<HTMLDivElement | null>(null);
  const founder_ref = useRef<HTMLDivElement | null>(null);
  const media_ref = useRef<HTMLDivElement | null>(null);
  const [currentService, setCurrentService] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [showText, setShowText] = useState(false);

  const getMedia = media?.data?.filter((item) => (item.status && item.onHome));
  // console.log(getMedia, "getMedia",media?.data?.length);
  useEffect(() => {
    const initGSAP = async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;

      gsap.registerPlugin(ScrollTrigger);

      if (zoom_in_animation.current) {
        gsap.fromTo(
          zoom_in_animation.current,
          {
            clipPath: "inset(25% round 45px)",
          },
          {
            clipPath: "inset(0%)",
            borderRadius: "0px",
            ease: "power2.out",
            scrollTrigger: {
              trigger: zoom_in_animation.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              markers: false,
            },
          }
        );
      }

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
      {/* home banner */}
      <section
        className="relative h-[100vh] rsm:h-[80vh]"
        style={{
          filter: "grayscale(1)",
        }}
      >
        <video
          autoPlay
          playsInline
          webkit-playsinline
          loop
          muted
          className="w-full h-full object-cover"
        >
          <source src="video/1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <Link
          href="/#about"
          className="hidden lg:block absolute right-5 bottom-5 text-white h-[240px] w-[240px] shoulder z-40 scale-[.4] origin-bottom-right sm:scale-[.6] md:scale-[.8]"
        >
          <ScrollDown className=" scroll-rotate" />
          <FaArrowDown className="absolute left-[50%] top-[50%] text-[24px] translate-x-[-50%] translate-y-[-50%]" />
        </Link>
        <Link
          href="/#about"
          className=" lg:hidden absolute right-5 bottom-5 text-white  z-40"
        >
          <FaArrowDown className="text-[24px]" />
        </Link>

        <div className="absolute top-0 left-0 w-full h-full bg-[#00000050] flex items-center text-white py-[2pc]">
          <div className="container mx-auto">
            <div className="behind-text relative z-30">
              <div className="text-center uppercase" data-aos="fade-up">
                <h1 className="text-[192px] rsm:text-[100px] rmd:text-[120px] rmd:leading-[120px] rsm:leading-[100px] leading-[185px] custom">
                  Rules <br /> Global
                </h1>
                <p className="lg:max-w-[30%] max-w-[90%] mx-auto">
                  Crafting a legacy of innovation in sports experiences
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* <SocialLinks
          animation="fade-right"
          className="absolute bottom-5 left-5 flex-col gap-6 text-white"
        /> */}
      </section>

      {/* about */}
      <section className="my-28" id="about">
        <div className="container mx-auto">
          <div className="grid grid-cols-5 gap-5">
            <div className="col-span-12 sm:col-span-2">
              <Heading1
                noAnimation
                title="About US"
                link="/about"
                subTitle="Sports Tech Innovation Hub Based in New Delhi "
              />
            </div>
            <div className="col-span-12 sm:col-span-3">
              <p className="text-[28px] leading-[30px] sm:text-[30px] lg:text-[48px] lg:leading-[58px] font-medium text-animation">
                With 60+ (combined) years of expertise in planning and executing
                big ticket and sports events, Rules Global is a pioneer in
                sports innovation and excellence.
              </p>

              <div>
                <Btn1 link="/about" text="Read More" samePage />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* about */}

      {/* IMAGES */}
      <section className="mb-28 rsm:border-t rsm:pt-28">
        <div className="container mx-auto">
          <h1 className="!mb-10 text-center yellow text-6xl rsm:text-[35px]">
            From Grassroots to Greatness: Reimagining the Future of Sport
          </h1>
        </div>

        <div className="relative">
          <Image
            src={shape1}
            alt=""
            className="w-full h-auto absolute left-0 top-[-1.8px] z-10"
          />
          <Swiper
            modules={[Navigation, Autoplay]}
            slidesPerView={5}
            spaceBetween={20}
            speed={2000}
            loop
            autoplay
            navigation
            className="h-full"
            breakpoints={homeSwiperBreakpoints}
          >
            {[
              gallery9,
              media_7,
              gallery13,
              gallery4,
              gallery14,
              gallery5,
              gallery2,
              moment1,
              moment2,
              gallery8,
              media_11,
              media_13,
            ]?.map((item, i) => {
              return (
                <SwiperSlide key={i}>
                  <Image
                    src={item}
                    height={1500}
                    width={1500}
                    className="w-full h-[250px] sm:h-[483px] object-cover"
                    alt={"home_banner_img"}
                  />
                </SwiperSlide>
              );
            })}
          </Swiper>
          <Image
            src={shape2}
            alt=""
            className="w-full h-auto absolute left-0 bottom-[-1.8px] z-10"
          />
        </div>
        <div className="container mx-auto">
          <Btn1
            link="/gallery"
            samePage
            text="See Pics"
            className="mx-auto mt-3 sm:!mt-0 relative z-20"
          />
          <div className="mt-[2pc] sm:text-center" data-aos="fade-up">
            <p
              className={`rsm:text-[28px] rsm:leading-[30px] text-3xl sm:leading-[45px] ${
                showText ? "" : "rmd:line-clamp-7 rmd:line-clamp-1"
              }`}
            >
              Our mission is to spark a grassroots sports movement and redefine
              the future of the game by blending high-quality, engaging, and
              rewarding tournaments with innovative, tech-driven platforms.
              Through data-enriched leagues, original sports IPs, and inclusive
              community campaigns, we aim to inspire participation, nurture
              emerging talent, and build a connected ecosystem that empowers
              athletes, fans, and stakeholders at every level.
            </p>
            <button
              onClick={() => setShowText(!showText)}
              className=" md:hidden mt-4"
            >
              {showText ? (
                <FaArrowUp className="text-[24px]" />
              ) : (
                <FaArrowDown className="text-[24px]" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* services */}
      <section className="mb-28 rsm:border-t rsm:pt-28">
        <div className="container mx-auto">
          <Heading2
            link="/services"
            span="What We Do Best "
            title=" Services"
            icon={
              <DownArrow className="arrow-btn h-max w-auto xl:w-[200px] rotate-[130deg]" />
            }
            subTitle="We harness technology, data, and storytelling to build powerful sports experiences."
          />
        </div>
        <div className="rlg:container lg:w-[90%] mx-auto">
          <div
            className="flex services rlg:gap-4 rlg:pb-3 rlg:overflow-x-scroll"
            onMouseLeave={() => {
              setCurrentService(0);
            }}
          >
            {service?.map((item, i) => {
              return (
                <div
                  key={i}
                  className={`group rlg:!w-full rlg:!grow-0 rlg:!min-w-[300px] lg:w-[20%] rlg:!ml-0 rlg:hover:!ml-0 box rounded-xl bg-black lg:h-[398px] hover:bg-[#efedea] hover:text-black custom  bg-center relative ${
                    i == currentService ? "active" : "inactive"
                  } ${i == 0 ? "rlg:bg-[#efedea] rlg:text-black" : ""}`}
                  style={{
                    zIndex: service.length - i,
                  }}
                  onMouseEnter={() => setCurrentService(i)}
                >
                  <div
                    className={`inner relative z-10 overflow-hidden space-y-5  h-full w-full py-[3pc]  px-[2pc]  `}
                  >
                    <h1 className="num absolute top-5 !text-6xl rsm:text-[40px] right-5 text-[#afadab] ">
                      {String(i + 1).padStart(2, "0")}
                    </h1>
                    <h2 className={`!mb-0 font-semibold text-5xl  w-[85%]`}>
                      {item.name}
                    </h2>
                    <p className="line-clamp-4 opacity-80">{item.text}</p>
                    <div className="lg:invisible hid-btn lg:group-hover:visible transition-all duration-300">
                      <Btn1
                        link="/services"
                        text="Read More"
                        samePage
                        className={`!border-[2px] !bg-transparent ${
                          i == 0 ? "rlg:!text-black rlg:!border-black" : ""
                        } rlg:group-hover:!text-black rlg:group-hover:!border-black lg:!text-black lg:!border-black !mt-0`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* projects */}
      <section className="mb-28">
        <div className="container mx-auto">
          <Heading3 span="In the Spotlight" title="Our Big Projects" />
          <div className="flex rlg:overflow-x-scroll rlg:pb-4 lg:grid grid-cols-2 gap-6">
            {projects.map((item, i) => {
              return (
                <div
                  key={i}
                  className="col-span-2 sm:col-span-1 rsm:!min-w-[330px] rlg:min-w-[400px]"
                  data-aos="fade-up"
                >
                  <div className="overflow-hidden h-full border border-white rounded-lg p-6">
                    <Image
                      src={item.img}
                      height={1500}
                      width={1500}
                      className="w-full h-[200px] sm:h-[250px] lg:h-[400px] object-cover rounded-lg"
                      alt={"home_banner_img"}
                    />
                    <div className="space-y-4 mt-5">
                      <h5 className={`!mb-0 poppins font-semibold`}>
                        {item.title}
                      </h5>
                      <p className="line-clamp-5">{item.text}</p>
                      <Btn1 text="Know More" link={item.link} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* video */}
      {/* <CursorImage ref={zoom_in_animation}>
        <h4 className="bg-yellow leading-[30px] flex items-center justify-center h-[150px] w-[150px] rounded-full text-black font-semibold uppercase">
          Play <br /> Reel
        </h4>
      </CursorImage> */}
      <section
        ref={width <= breakpoints.lg ? null : zoom_in_animation}
        className="!pb-4 md:!pb-28 bg mx-auto   w-full rsm:container rsm:mx-auto"
        onClick={() => setShowVideo(true)}
      >
        <iframe
          src="https://www.youtube.com/embed/exN1rgqU2oQ"
          title="Abhishek Bachchan On ETPL Foray, Business Of Sports &amp; More | Young Turks Reloaded"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="w-full h-[210px] sm:h-[50vh] md:h-[100vh] object-cover"
        ></iframe>
        {/* <video
          autoPlay
          loop
          muted
        >
          <source src="video/2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video> */}
      </section>
      {/* ============================================ */}
      <section className="pb-28 px-[1pc] md:px-[2pc] mx-auto">
        <div className="grid rsm:grid-cols-1 grid-cols-2 gap-4">
          {[
            "https://www.youtube.com/embed/JFOqouLoiJY?si=8SSOE7NDiiVwfEwb",
            "https://www.youtube.com/embed/pAU_z1sYU4c?si=mj-E98vfmzZ6F0BP",
          ].map((item, i) => (
            <iframe
              src={item}
              key={i}
              title="Abhishek Bachchan On ETPL Foray, Business Of Sports &amp; More | Young Turks Reloaded"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-[210px] sm:h-[300px] md:h-[350px] lg:h-[450px] object-cover sm:rounded-xl md:rounded-2xl"
            ></iframe>
          ))}
        </div>
      </section>

      {/* founder */}
      <section className="mb-28">
        <div className="w-[90%] mx-auto">
          <Heading3
            span="Leadership"
            link="/founder"
            title="Meet Our Founders"
          />
          {/* <CursorImage ref={founder_ref}>
            <h5 className="bg-yellow leading-[30px] text-center  flex items-center justify-center h-[120px] w-[120px] rounded-full text-black font-semibold uppercase">
              View <br /> Details{" "}
            </h5>
          </CursorImage> */}
          <div
            className="grid grid-cols-2 xl:grid-cols-4 gap-6"
            ref={founder_ref}
            data-aos="fade-up"
          >
            {founder?.map((item, i) => (
              <FounderCard item={item} key={i} />
            ))}
          </div>
        </div>
      </section>

      {/* quote */}
      <section className="mb-28 rsm:border-b rsm:pb-28">
        <div className="container mx-auto text-center">
          <div className="mx-auto space-y-14">
            <Quote className="mx-auto" />

            <Heading3
              link="/founder/Abhishek%20Bachchan"
              className="lg:!w-[80%]"
              title=" In sports, as in life, greatness isn't given - it's
              earned. We are here to fuel that journey."
              titleClass="rsm:!text-[40px] rsm:!leading-[50px] !text-[70px] !leading-[70px]"
            />
            <div>
              <p className="text-animation">Abhishek Bachchan</p>
              <div>
                <p className="text-animation">Co-Founder, Rules Global </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* media */}
      {getMedia && getMedia.length > 0 && (
        <section className="mb-28">
          <div className="container mx-auto">
            <Heading2
              title="Media Coverage"
              titleClass="text-[90px]"
              span="Making Headlines"
              icon={
                <Image
                  src={shoot}
                  alt=""
                  className="arrow-btn h-[200px] w-auto object-contain object-bottom"
                />
              }
              link="/media"
              subTitle="Our work has been featured across top sports networks and leading publications - see who's talking about us!"
            />

            <div
              className="flex rlg:overflow-x-scroll rlg:pb-2 lg:grid grid-cols-2 gap-6"
              ref={media_ref}
            >
              {getMedia?.map((item, i) => (
                <MediaCards item={item} i={i} key={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* lets connect */}
      <LetsConnect className="border-t mt-28" />

      <Modal open={showVideo} setOpen={setShowVideo}>
        <video
          autoPlay
          loop
          muted
          className="w-full h-full object-cover rounded-2xl border border-white"
        >
          <source src="video/1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </Modal>
    </main>
  );
}
