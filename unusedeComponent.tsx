/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */
import CursorImage from "@/utils/CursorImage";
import { founder, gallery } from "@/utils/data";
import { img1, moment1, ourexcellence } from "@/utils/images";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { FaHandPointRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Mousewheel, Navigation } from "swiper/modules";

{
  /* projects */
}
<section className="mb-28">
  <div className="container mx-auto">
    <div className="text-center lg:w-[70%] mx-auto mb-20">
      <h1 className="text-6xl rsm:text-[40px]  shoulder font-medium mb-4">
        Our Projects
      </h1>
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. At facere
        dolore aliquid qui a iste id quasi totam officiis. Maiores, expedita vel
        fuga quaerat quia vero quidem ipsum totam nam?
      </p>
    </div>{" "}
  </div>
  <ul className="grid grid-cols-3 gap-1">
    {Array(6)
      .fill(0)
      .map((_, i) => {
        return (
          <li className={`col-span-1`} key={i} data-aos="fade-up">
            <Link
              href="#"
              className="relative block  clip-hover-effect h-[500px]"
            >
              <video
                autoPlay
                loop
                muted
                className="w-full h-full object-cover "
              >
                <source src="video/1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              <h5 className="!mb-0  shoulder text-white opacity-0 hover:opacity-100 absolute top-0 left-0 w-full h-full flex items-center justify-center text-[30px] font-medium bg-[#00000050]">
                Rules global is in news
              </h5>
            </Link>
          </li>
        );
      })}
  </ul>
</section>;

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [message, setMessage] = useState("");

export const contactFields = [
  { label: "Name", value: name, set: setName, type: "input" },
  { label: "Email", value: email, set: setEmail, type: "input" },
  { label: "Phone", value: phone, set: setPhone, type: "input" },
  { label: "Message", value: message, set: setMessage, type: "textarea" },
];

{
  /* contact */
}
<section className="py-28" id="contact">
  <div className="container mx-auto">
    <div className="grid grid-cols-2 ">
      <div className="" data-aos="fade-right">
        <Image src={img1} alt="" className="h-[80vh] w-full object-cover" />
      </div>
      <div
        className="p-[2pc] bg-[#ffffff] h-full flex flex-col justify-center"
        data-aos="fade-left"
      >
        <div className=" mb-4">
          <h2 className="shoulder font-medium text-4xl ">
            Experience the Difference
          </h2>
          <p>
            Get in touch with Rules Sport Tech. We&apos;re passionate about
            elevating the world of sports and creating impactful events.
            Let&apos;s collaborate and make a difference
          </p>
        </div>
        <form className="grid grid-cols-2 gap-x-4 gap-y-8">
          {contactFields.map(({ label, type, set, value }, i) => {
            return (
              <div
                className={`${
                  label.toLowerCase() == "name" ||
                  label.toLowerCase() == "message"
                    ? "col-span-2"
                    : ""
                }`}
                key={i}
              >
                {type == "input" && (
                  <input
                    type="text"
                    className="form-control border-0 !py-4 bg-[#00000050]"
                    placeholder={label}
                    value={value}
                    onChange={(e) => set(e.target.value)}
                  />
                )}
                {type == "textarea" && (
                  <textarea
                    rows={3}
                    className="form-control border-0 !py-4 bg-[#00000050]"
                    placeholder={label}
                    value={value}
                    onChange={(e) => set(e.target.value)}
                  />
                )}
              </div>
            );
          })}
          <div className="col-span-2">
            <Link href="/" className={`btn btn-black btn-hover-1 w-max`}>
              <span className="relative z-10">Join Us</span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  </div>
</section>;

{
  /* about */
}
<section className="mb-28 ">
  <div className="container mx-auto">
    <div className="grid grid-cols-2 gap-16">
      <div className="space-y-[3pc]">
        <div className="title">
          <h6 className="yellow" data-aos="fade-up">
            Who Are We
          </h6>
          <h1 className="text-7xl  shoulder text-animation" data-aos="fade-up">
            At Rules, We are Commitment To Excellence
          </h1>
        </div>
        <div className="">
          <ul
            className=" text-[18px] space-y-4 flex flex-col font-light"
            data-aos="fade-up"
          >
            <li style={{ display: "ruby" }}>
              <span>
                <FaHandPointRight className="pr-2 text-[30px] yellow" />
              </span>
              <span className="text-animation">
                {" "}
                To{" "}
                <span className="yellow font-medium">
                  India&apos;s Young Sporting Talent
                </span>{" "}
                India is the youngest country in the world and will remain so
                for some time. Every second person in India is possibly below
                25.
              </span>
            </li>
            <li style={{ display: "ruby" }}>
              <span>
                <FaHandPointRight className="pr-2 text-[30px] yellow" />
              </span>
              <span className="text-animation">
                To{" "}
                <span className="yellow font-medium">
                  Women professional sports
                </span>{" "}
                which had a record-breaking year in 2022. The levels of
                interest, attendance, viewership, media coverage, and investment
                have never been higher. The upward trend is continuing.
              </span>
            </li>
            <li style={{ display: "ruby" }}>
              <span>
                <FaHandPointRight className="pr-2 text-[30px] yellow" />
              </span>
              <span className="text-animation">
                To <span className="yellow font-medium">Technology</span> which
                is the need of the hour, as we aim to infuse it every aspect of
                sports at all levels, empowering young sports people and by
                creating a more immersive experience for fans at live events and
                at home
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div data-aos="fade-left">
        <Image
          className="w-full h-full object-cover"
          alt=""
          src={ourexcellence}
        />
      </div>{" "}
    </div>
  </div>
</section>;
const [currrentProject, setCurrrentProject] = useState(0);
const [projectImage, setProjectImage] = useState(moment1);
const zoom_in_animation = useRef<HTMLDivElement | null>(null);
const projectRef = useRef<HTMLUListElement | null>(null);

{
  /* project */
}
<section className=" py-28 mt-28 border-t">
  <div className="container mx-auto">
    <div className="grid grid-cols-2 mb-28 items-center">
      <div className="">
        <h5 className="yellow poppins">Featured Work</h5>
        <h1 className="text-[160px]  font-medium text-animation">Projects</h1>
        <p className="w-[70%] ml-auto uppercase text-animation !block">
          Please explore my selected projects below. Click on each one for an
          overview
        </p>
      </div>
      <div className="flex justify-center items-center">
        <Link href="/project" className="all-project-btn !mb-0">
          All <br />
          Projects
        </Link>
      </div>
    </div>
  </div>
  <ul className="media-links " ref={projectRef}>
    {Array(5)
      .fill(0)
      .map((_, i) => {
        const percentage = Math.floor(Math.random() * gallery.length);
        return (
          <li
            key={i}
            className={`${
              currrentProject == i ? "active" : ""
            } border-b border-lightgray py-6 px-12 clip-hover-effect h5 !mb-0 poppins group`}
            onMouseEnter={() => {
              setCurrrentProject(i);
              setProjectImage(gallery[percentage]);
            }}
          >
            <Link
              href={`/project/0`}
              className="relative flex items-center justify-between gap-36 h-full w-full z-10"
            >
              <div className="flex items-center gap-28">
                <h5 className="yellow group-hover:opacity-100 opacity-50 font-semibold !text-[82px] !mb-0 ">
                  {String(i + 1).padStart(2, "0")}
                </h5>
                <h3 className="font-medium !text-[82px] !mb-0 group-hover:opacity-100 opacity-50">
                  project {i + 1}
                </h3>
              </div>
              <p>Visual / Branding</p>
            </Link>
          </li>
        );
      })}
  </ul>
  <CursorImage ref={projectRef}>
    <Image
      src={projectImage.src}
      alt="Cursor"
      width={1500}
      height={1500}
      className="h-[360px] w-[350px] object-cover rounded-lg z-10"
    />
  </CursorImage>
</section>;

{
  /* founder */
}
<section className="mb-28">
  <div className="container-fluid mx-auto">
    <div className="text-center lg:w-[50%] mx-auto mb-20">
      <h6 className="yellow">Our Founder</h6>
      <h1 className="text-6xl rsm:text-[40px]  shoulder font-medium text-animation">
        Meet Our Founders
      </h1>
    </div>
    <Swiper
      modules={[Navigation, Autoplay]}
      slidesPerView={3}
      spaceBetween={20}
      speed={2000}
      loop
      autoplay
      navigation
      className="h-full !pb-[4pc]"
      data-aos="fade-up"
    >
      {founder?.map((item, i) => {
        return (
          <SwiperSlide key={i}>
            <div className="overflow-hidden h-full border border-white rounded-lg p-6">
              <Image
                src={item.img}
                height={1500}
                width={1500}
                className="w-full h-[300px] object-cover rounded-lg"
                alt={"home_banner_img"}
              />
              <div className="space-y-4 mt-5">
                <h5 className={`!mb-0 poppins font-semibold`}>{item.name}</h5>
                <p
                  className="line-clamp-3"
                  dangerouslySetInnerHTML={{
                    __html: item.text,
                  }}
                />
                <div>
                  <Link
                    href="/about"
                    className="btn btn-yellow !text-[14px] !py-3 btn-hover-2"
                  >
                    <div className="wrap">
                      {Array(2)
                        .fill(0)
                        .map((_, i) => (
                          <span key={i}>Know More</span>
                        ))}
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  </div>
</section>;

<section className=" pt-28 before:bg-[url('/designs/bg_1.png')] bg before:!bg-left-top">
  <div className="container mx-auto">
    <div className="text-center lg:w-[70%] mx-auto mb-20">
      <h6 className="yellow">Media Coverage</h6>
      <h1 className="text-6xl rsm:text-[40px]  shoulder font-medium text-animation">
        List of recognitions that makes us proud
      </h1>
    </div>{" "}
  </div>
  <div className="container-fluid mx-auto">
    <div className="columns-10 gap-2">
      {/* {media?.map((item, i) => {
        const height = [
          "h-[100px]",
          "h-[130px]",
          "h-[150px]",
          "h-[110px]",
          "h-[120px]",
          "h-[140px]",
        ];
        const randomHeight = height[Math.floor(Math.random() * height.length)];

        return (
          <div key={i} data-aos="fade-up" className="break-inside-avoid mb-2">
            <Link
              href={item.link}
              className="block overflow-hidden h-full"
              // data-aos="fade-up"
            >
              <Image
                src={Array.isArray(item.img) ? item.img[0] : item.img}
                height={1500}
                width={1500}
                className={`w-full object-cover rounded-md ${randomHeight}`}
                alt={"home_banner_img"}
              />
            </Link>
          </div>
        );
      })} */}
    </div>
    <div data-aos="fade-up" className="mt-[2pc]">
      <Link
        href="/media"
        className="btn btn-yellow btn-hover-2 mx-auto text-center"
      >
        <div className="wrap">
          {Array(2)
            .fill(0)
            .map((_, i) => (
              <span key={i}> View More</span>
            ))}
        </div>
      </Link>
    </div>
  </div>
</section>;

{
  /* Marquee */
}
<section className=" ">
  <div className="bg-white text-black">
    <h1 className="!mb-0 text-[50px] py-4 font-semibold text-center">
      &quot;In sports, as in life, greatness isn&apos;t given - it&apos;s
      earned. We are here to fuel that journey.&quot;
    </h1>
  </div>

  <div className="bg-[#1a1a1a] font-medium">
    <p className=" text-center mt-0">
      By Abhishek Bachchan, Global Co-Founder of Rules
    </p>
  </div>
</section>;

//    <section className="mb-28">
//         <div className="container mx-auto">
//           <Heading2
//             link="/services"
//             span="What I Do"
//             title=" Services"
//             icon={
//               <DownArrow className="arrow-btn h-[200px] w-[200px] rotate-[130deg]" />
//             }
//             subTitle="Comprehensive digital services to boost your online presence and
//                 achieve impactful results."
//           />
//         </div>
//         <div className="w-[90%] mx-auto">
//           <div
//             className="flex services"
//             onMouseLeave={() => {
//               setCurrentService(0);
//             }}
//           >
//             {service?.map((item, i) => {
//               return (
//                 <div
//                   key={i}
//                   className={`group w-[20%] box rounded-xl bg-black h-[398px] hover:bg-[#efedea] hover:text-black custom  bg-center relative ${
//                     i == currentService ? "active" : "inactive"
//                   }`}
//                   style={{
//                     zIndex: service.length - i,
//                   }}
//                   onMouseEnter={() => setCurrentService(i)}
//                 >
//                   <div
//                     className={`inner relative z-10 overflow-hidden space-y-5  h-full w-full py-[3pc]  px-[2pc]  `}
//                   >
//                     <h1 className="num absolute top-5 !text-6xl rsm:text-[40px] right-5 text-[#afadab] ">
//                       {String(i + 1).padStart(2, "0")}
//                     </h1>
//                     <h2 className={`!mb-0 font-semibold text-5xl  w-[85%]`}>
//                       {item.name}
//                     </h2>
//                     <p className="line-clamp-4 opacity-80">{item.text}</p>
//                     <div className="hidden hid-btn group-hover:block">
//                       <Btn1
//                         link="#"
//                         text="Read More"
//                         className="!border-[2px] !bg-transparent !text-black !border-black !mt-0"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       .services {
//   .active {
//     width: 300px;
//     z-index: 33 !important;
//     flex-grow: 1.3;
//     background-color: $cream;
//     color: black;
//     .hid-btn{
//       display: block !important;
//     }
//     // .num {
//     //   color: black !important;
//     //   opacity: 1 !important;
//     // }
//   }
//   .active:not(:first-child) {
//     margin-left: -1% !important;
//   }
//   .active,
//   .inactive,
//   .box {
//     transition: all 0.5s ease;
//   }
//   .box {
//     flex: 1;
//     transition: all 0.5s;
//     border: 1px solid $cream;

//     &:hover {
//       margin-left: -1% !important;
//       // color: #fff;
//       background-position: right;
//     }
//     .inner {
//       border-radius: inherit;
//     }

//     &:not(:first-child) {
//       margin-left: -10%;
//     }
//   }
// }

//  {service?.map((item, i) => {
//             return (
//               <div
//                 key={i}
//                 className={`group w-[20%] box rounded-xl h-[398px] hover:bg-[#efedea] bg-cover bg-no-repeat  custom  bg-center relative ${
//                   i == currentService ? "active" : "inactive"
//                 }`}
//                 style={{
//                   zIndex: service.length - i,
//                   backgroundImage:
//                     i === currentService && item.img
//                       ? `url(${item.img.src})`
//                       : "none",
//                   backgroundColor:
//                     i === currentService ? "transparent" : "black",
//                 }}
//                 onMouseEnter={() => {
//                   setCurrentService(i);
//                   console.log(item.img, "item.img");
//                 }}
//               >
//                 <div
//                   className={`inner relative z-10 overflow-hidden space-y-5  h-full w-full py-[3pc]  px-[2pc]  `}
//                 >
//                   <h1 className="num absolute top-5 !text-6xl rsm:text-[40px] right-5 text-[#afadab] ">
//                     {String(i + 1).padStart(2, "0")}
//                   </h1>
//                   <h2 className={`!mb-0 font-semibold text-5xl  w-[85%]`}>
//                     {item.name}
//                   </h2>
//                   <p className="line-clamp-4 opacity-80">{item.text}</p>
//                   <div className="hidden hid-btn group-hover:block">
//                     <Btn1
//                       link="#"
//                       text="Read More"
//                       className="!border-[2px] !bg-transparent !mt-0"
//                     />
//                   </div>
//                 </div>
//               </div>
//             );
//           })}

{
  /* {media.map((item, i) => {
                return (
                  <li key={i} data-aos="fade-up" className="relative z-20">
                    <Link
                      href={item.link}
                      className="group relative flex items-center justify-between gap-36 h-full w-full z-10 bg-[#1a1a1a] rounded-xl px-[2pc]"
                    >
                      <div className="flex items-center gap-5 justify-between flex-1">
                        <h3
                          style={{
                            WebkitTextStrokeWidth: "1px",
                            WebkitTextStrokeColor: "white",
                            color: "transparent",
                          }}
                          className="bg-black h-[80px] w-[80px] flex items-center justify-center rounded-full poppins font-bold"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </h3>
                        <div className="xl:w-[80%]">
                          {" "}
                          <h3 className="font-medium uppercase">{item.source}</h3>
                          <p>{item.headline}</p>
                        </div>
                      </div>
                      <Image
                        src={gallery14}
                        alt=""
                        className="h-[180px] w-[190px] object-cover rounded-lg -rotate-12 "
                      />
                      <Btn1
                        text="Read More"
                        className="!m-0 w-max group-hover:bg-yellow group-hover:text-black "
                      />
                    </Link>
                  </li>
                );
              })} */
}

{
  /*
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
    const [isPlaying, setIsPlaying] = useState<boolean[]>([
      false,
      false,
      false,
      false,
    ]);
    const [isMuted, setIsMuted] = useState<boolean[]>([true, true, true, true]);
  
    const togglePlay = (index: number) => {
      const video = videoRefs.current[index];
      if (video) {
        if (video.paused) {
          video.play();
        } else {
          video.pause();
        }
  
        setIsPlaying((prev) => {
          const updated = [...prev];
          updated[index] = !updated[index];
          return updated;
        });
      }
    };
  
    const toggleMute = (index: number) => {
      const video = videoRefs.current[index];
      if (video) {
        video.muted = !video.muted;
  
        setIsMuted((prev) => {
          const updated = [...prev];
          updated[index] = !updated[index];
          return updated;
        });
      }
    };
   <div key={i} className="relative">
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  loop
                  muted={isMuted[i]}
                  className="w-full h-[400px] object-cover rounded-2xl"
                  data-aos="fade-up"
                  data-aos-delay={i * 200}
                >
                  <source src="/video/2.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

             
                <div className="absolute bottom-4 left-4 flex gap-3 ">
                  <button
                    onClick={() => togglePlay(i)}
                    className="bg-black bg-opacity-60 text-white p-2 rounded-full"
                  >
                    {isPlaying[i] ? <FaPause /> : <FaPlay />}
                  </button>
                  <button
                    onClick={() => toggleMute(i)}
                    className="bg-black bg-opacity-60 text-white p-2 rounded-full"
                  >
                    {isMuted[i] ? <FaVolumeMute /> : <FaVolumeUp />}
                  </button>
                </div>
              </div> */
}

{
  /* testimonials */
}
{
  /* <section className="border-b  overflow-hidden bg-[#1a1a1a] pt-28">
                      <div className="container mx-auto">
                        <div className="grid grid-cols-6 gap-16">
                          <div className="col-span-2">
                            <Heading1
                              span="Testimonials"
                              htmlTitle="What <br /> They Say"
                              titleClass="!text-[96px] !leading-[96px]"
                              subTitle="Genuine words from the people I've had the pleasure to
                                work with."
                              subTitleClass="!w-full mt-[30px]"
                            />
                          </div>
                          <div className="col-span-4">
                            <Swiper
                              modules={[Autoplay, Mousewheel]}
                              slidesPerView="auto"
                              spaceBetween={20}
                              speed={800}
                              direction="vertical"
                              mousewheel={{
                                forceToAxis: true,
                                releaseOnEdges: true,
                              }}
                              className="h-[80vh] testimonial"
                            >
                              {Array(6)
                                .fill(0)
                                ?.map((_, i) => (
                                  <SwiperSlide key={i} className="!h-auto">
                                    <div className="bg-[#EFEDEA] p-[4pc] rounded-lg relative min-h-[240px] border border-lightgray">
                                      <h3 className="num absolute top-5 left-5 font-medium text-[#ACABA9]">
                                        0{i + 1}
                                      </h3>
                                      <p className="text-[#121212] text-[24px] italic mb-[1.5pc] leading-[34px]">
                                        &quot;One of the best template I've ever had. I love
                                        it! It's fully customizable, well coded, fast and
                                        responsive - fitting for all kind of devices.&quot;
                                      </p>
                                      <p className="text-[#848382] text-[17px] leading-[24px]">
                                        - Brendak
                                      </p>
                                    </div>
                                  </SwiperSlide>
                                ))}
                            </Swiper>
                          </div>
                        </div>
                      </div>
                    </section> */
}
