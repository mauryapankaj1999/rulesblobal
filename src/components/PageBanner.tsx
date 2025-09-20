import React, { useEffect } from "react";

function PageBanner({
  title,
  subtitle,
  children,
  className = "",
  style = {},
}: {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section
      style={style}
      className={`${className} h-screen pt-24 pb-4 mb-24 relative  shadow-[inset_0_0_0_2000px_#000000e0] bg-cover bg-center bg-no-repeat`}
    >
      <div className="container mx-auto h-full">
        <div className="flex flex-col justify-center items-center h-full uppercase text-center">
          {subtitle && <h5 className="poppins yellow">{subtitle}</h5>}
          <h1 className="text-[120px] ">{title}</h1>
          {children}
        </div>
      </div>
    </section>
  );
}

function MemoizedPageBanner2({
  title,
  subtitle,
  children,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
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
    <section className={` pt-28 border-t mb-24 ${className}`}>
      <div className="container mx-auto">
        <div>
          {subtitle && <h5 className="rsm:text-[18px] yellow poppins">{subtitle}</h5>}
          <h1 className="rsm:text-[57px] rsm:leading-[60px] text-[120px]  font-medium text-animation">{title}</h1>
          {children}
        </div>
      </div>
    </section>
  );
}

export default React.memo(PageBanner);
export const PageBanner2 = React.memo(MemoizedPageBanner2);
