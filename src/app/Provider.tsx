"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import AOS from "aos";
import "aos/dist/aos.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const AnimatedCursor = dynamic(() => import("react-animated-cursor"), {
  ssr: false,
});
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useWindowWidth } from "@/hooks/useWindowWidth";
import { breakpoints } from "@/utils/data";

gsap.registerPlugin(ScrollTrigger);

export default function Provider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const width = useWindowWidth();
  useEffect(() => {
    AOS.init({
      once: false,
      startEvent: "DOMContentLoaded",
      mirror: true,
      offset: 100,
    });
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);
  }, []);

  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      {/* <HydrationBoundary state={dehydrate(queryClient)}>
      </HydrationBoundary> */}
      {width >= breakpoints.lg ? (
        <AnimatedCursor
          innerSize={8}
          outerSize={50}
          color="255, 255, 255"
          outerAlpha={0.2}
          innerScale={1}
          outerScale={2}
          clickables={[
            "a",
            "button",
            "input",
            "select",
            "textarea",
            ".link",
            ".custom", // just the selector — no options object
          ]}
          // hasBlendMode={false}
          innerStyle={{
            backgroundColor: "white",
          }}
          outerStyle={{
            border: "2px solid white",
          }}
        />
      ) : null}

      {children}
    </QueryClientProvider>
  );
}
