import { Btn2 } from "@/utils/button";
import React from "react";

function LetsConnect({ className = "" }: { className?: string }) {
  return (
    <section className={`py-28 ${className} overflow-hidden`}>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
          <div className="" data-aos="fade-right">
            <h1 className="text-[60px] leading-[60px] sm:text-[90px] sm:leading-[90px]  lg:text-[150px] lg:leading-[150px] xl:text-[160px] xl:leading-[160px]  font-medium">
              Let&apos;s Work Together
            </h1>
          </div>
          <div className="flex rsm:flex-row-reverse flex-col gap-6 justify-center items-center">
            <Btn2
              text="let's 
                   connect"
              link="/contact"
            />
            <p className="lg:w-[50%] rsm:text-[14px] mx-auto uppercase flex-1" data-aos="fade-up">
              We're always open to exciting collaborations - let's team up to
              create game-changing sports media experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LetsConnect;
