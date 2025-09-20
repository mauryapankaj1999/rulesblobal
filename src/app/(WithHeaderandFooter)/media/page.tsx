"use client";
import React, { useEffect, useState } from "react";
import { PageBanner2 } from "@/components/PageBanner";
import MediaCards from "@/components/cards/MediaCards";
import { useMedia } from "@/services/media.service";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useWindowWidth } from "@/hooks/useWindowWidth";
import { breakpoints } from "@/utils/data";

function Page() {
  const width = useWindowWidth();
  const pageSize = 10;
  const [pageIndex, setPageIndex] = useState(0);
  const { data: media } = useMedia({
    pageSize,
    pageIndex,
  });

  const totalPages = Math.ceil((media?.total ?? 0) / pageSize);
  const visiblePages = width <= breakpoints.sm ? 4 : 7;
  const startPage = Math.max(
    0,
    Math.min(
      pageIndex - Math.floor(visiblePages / 2),
      totalPages - visiblePages
    )
  );
  const endPage = Math.min(totalPages, startPage + visiblePages);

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pageIndex]);

  return (
    <main>
      <PageBanner2
        title="Media Coverage"
        subtitle="Making Headlines"
        className="!mb-5"
      />
      <section className="overflow-x-hidden mb-28">
        <div className="container mx-auto">
          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
            {media?.data
              ?.filter((item) => item.status)
              ?.map((item, i) => (
                <MediaCards isMediaPage item={item} i={i} key={i} />
              ))}
          </ul>

          {/* =============== pagination =============== */}
          <ul className="flex gap-2 items-center justify-center">
            <li
              onClick={() => setPageIndex((prev) => Math.max(prev - 1, 0))}
              className={`h-[40px] sm:h-[50px] w-[40px] sm:w-[50px] border border-white rounded-full flex items-center justify-center cursor-pointer ${
                pageIndex === 0 ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <FaChevronLeft />
            </li>

            {Array(endPage - startPage)
              .fill(0)
              .map((_, i) => {
                const pageNum = startPage + i;
                return (
                  <li
                    key={pageNum}
                    onClick={() => setPageIndex(pageNum)}
                    className={`h-[40px] sm:h-[50px] w-[40px] sm:w-[50px] rounded-full flex items-center justify-center cursor-pointer ${
                      pageNum === pageIndex
                        ? "bg-[#fcaf17] border border-yellow text-black font-bold"
                        : ""
                    }`}
                  >
                    {pageNum + 1}
                  </li>
                );
              })}

            <li
              onClick={() =>
                setPageIndex((prev) => Math.min(prev + 1, totalPages - 1))
              }
              className={`h-[40px] sm:h-[50px] w-[40px] sm:w-[50px] border border-white rounded-full flex items-center justify-center cursor-pointer ${
                pageIndex >= totalPages - 1
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              <FaChevronRight />
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}

export default Page;
