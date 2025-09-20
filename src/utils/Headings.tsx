import Link from "next/link";
import React, { memo, useEffect } from "react";
import { Btn2 } from "./button";

// head1 and head2 are the same, but head1 is used for h2 and head2 is used for h1
function Head1({
  title,
  span,
  className = "",
  htmlTitle,
  titleClass = "",
  spanClass = "",
  subTitle,
  subTitleClass = "",
  noAnimation = false,
  link = "#",
}: {
  title?: string;
  span?: string;
  className?: string;
  titleClass?: string;
  spanClass?: string;
  subTitle?: string;
  subTitleClass?: string;
  htmlTitle?: string;
  noAnimation?: boolean;
  link?: string;
}) {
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
  const titleStyle =
    "text-[80px] rsm:text-[55px]  shoulder font-medium text-animation uppercase mb-[30px]";
  return (
    <Link
      href={link}
      className={`${className ? className : ""} block`}
      data-aos={!noAnimation ? "fade-up" : ""}
    >
      {span && (
        <p
          className={`tracking-[1px] leading-[20px] yellow font-medium mb-12 text-animation !block uppercase ${
            spanClass ?? ""
          }`}
        >
          {span}
        </p>
      )}
      {title && (
        <h1 className={`${titleStyle} ${titleClass ?? ""}`}>{title}</h1>
      )}
      {htmlTitle && (
        <h1
          className={`${titleStyle} ${titleClass ?? ""}`}
          dangerouslySetInnerHTML={{
            __html: htmlTitle ?? "",
          }}
        />
      )}
      {subTitle && (
        <p
          className={`text-animation !block uppercase text-[19px] rsm:text-[14px] leading-[22px] w-[60%] ${
            subTitleClass ?? ""
          }`}
        >
          {subTitle}
        </p>
      )}
    </Link>
  );
}

function Head2({
  title,
  span,
  className = "",
  link = "#",
  showBtn = false,
  titleClass = "",
  spanClass = "",
  subTitle,
  subTitleClass = "",
  btnText,
  icon,
}: {
  title: string;
  span?: string;
  className?: string;
  link?: string;
  showBtn?: boolean;
  titleClass?: string;
  spanClass?: string;
  subTitle?: string;
  subTitleClass?: string;
  btnText?: string;
  icon?: React.ReactNode;
}) {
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
    <Link
      href={link}
      className={`grid grid-cols-12 gap-5 mb-28 items-end lg:items-center ${className}`}
    >
      <div className="col-span-12 md:col-span-8 xl:col-span-6">
        {span && (
          <h5 className={`text-[17px] yellow poppins uppercase ${spanClass}`}>
            {span}
          </h5>
        )}
        {title && (
          <h1
            className={`rsm:text-[55px] rsm:leading-[60px] text-[160px]  font-medium text-animation uppercase ${titleClass}`}
          >
            {title}
          </h1>
        )}
        {subTitle && (
          <p
            className={`sm:w-[50%] rsm:text-[14px] sm:ml-[4pc] uppercase text-animation !block ${subTitleClass}`}
          >
            {subTitle}
          </p>
        )}
      </div>
      <div className="hidden sm:block md:col-span-4 xl:col-span-6">
        {showBtn && (
          <div className="flex justify-center items-center">
            <Btn2 link={link} text={btnText ?? ""} />
          </div>
        )}
        {icon && (
          <Link href={link} className="flex justify-center items-center">
            {icon}
          </Link>
        )}
      </div>
    </Link>
  );
}

function Head3({
  title,
  span,
  className = "",
  titleClass = "",
  link = "#",
}: {
  title: string;
  span?: string;
  className?: string;
  titleClass?: string;
  link?: string;
}) {
  return (
    <Link
      href={link}
      className={`!block text-center xl:w-[70%] 2xl:w-[50%] mx-auto mb-4 sm:mb-20 ${className}`}
    >
      {span && (
        <p className="rsm:text-[14px] text-[17px] yellow uppercase font-semibold !block mb-4 lg:mb-14 tracking-[1px]">
          {span}
        </p>
      )}
      {title && (
        <h1
          className={`rsm:text-[55px] text-[96px] sm:leading-[96px] uppercase  font-semibold text-animation ${titleClass}`}
        >
          {title}
        </h1>
      )}
    </Link>
  );
}

export const Heading1 = memo(Head1);
export const Heading2 = memo(Head2);
export const Heading3 = memo(Head3);
