import { TbTournament } from "react-icons/tb";
import {
  founder1,
  founder2,
  founder3,
  avatar,
  banner_1,
  banner_home,
  category,
  destination,
 
  gallery10,
  gallery11,
  gallery12,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
  gallery8,
  gallery9,
  img1,
  inspiration,
  login_bg,
  service1,
  service2,
  service3,
  service4,
  service5,
  dhiraj1,
  dhiraj2,
  dhiraj3,
  dhiraj4,
  priyanka1,
  priyanka2,
  priyanka3,
  priyanka4,
  Dhiraj_Malhotra,
  Priyanka_Kaul,
  Saurav,
  abhishek,
  abhishek2,
  abhishek3,
  abhishek4,
  gallery13,
  gallery14,
  project_2,

  media_5,
  media_9,
  media_7,
} from "./images";
import { FaBrain, FaUserTie } from "react-icons/fa";
import { IoPeople } from "react-icons/io5";
import { MdOutlineSportsCricket } from "react-icons/md";
import { StaticImageData } from "next/image";

export const tourImg = [
  inspiration,
  destination,
  banner_1,
  category,
  avatar,
  img1,
  login_bg,
  banner_home,
];

export const gallery = [
  media_7,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
  gallery8,
  gallery9,
  gallery10,
  gallery11,
  gallery12,
  gallery13,
  gallery14,
];

export interface IFounder {
  name: string;
  img: string | StaticImageData;
  designation: string;
  imgArr: (string | StaticImageData)[];
  text: string;
}

export const founder = [
  {
    name: "Abhishek Bachchan",
    img: abhishek,
    designation: "Co-Founder of Rules",
    imgArr: [abhishek2, abhishek3, abhishek4, media_5, media_9],
    text: `<p>Abhishek Bachchan is an actor and entrepreneur with a variety of business interests, including sports franchises, tech startups, and endorsements.</p>
    <p>He is the co-owner of the Indian Super League football club, Chennaiyin FC, and has actively promoted sports in India, also owning teams in the Pro Kabaddi League and Indian Street Premier League.</p>
    <p>His deep understanding of the sports industry and commitment to fostering competitive excellence will be pivotal in expanding cricket's footprint in Europe and shaping the ETPL into a world-class tournament.</p>`,
  },
  {
    name: "Dhiraj Malhotra",
    img: Dhiraj_Malhotra,
    designation: "CEO Delhi Capitals",
    imgArr: [founder1, dhiraj1, dhiraj2, dhiraj3, dhiraj4],
    text: `<p>Dhiraj is the Tournament Director for the ICC World Cup in Oct'23 and the ICC representative in India. He was CEO of Delhi Capitals until July 2023 and formerly General Manager at BCCI.</p>

<p>With over 24 years in sports administration, Dhiraj has worked with ICC, WMG, and IMG. He joined IPL as Tournament Director in 2008 and helped set it up.</p>

<p>Since 2005, Dhiraj has been a key part of the ICC core team, leading major men’s and women’s ICC tournaments.</p>

`,
  },
  {
    name: "Priyanka Kaul",
    img: Priyanka_Kaul,
    designation: "CEO, Forbes India and President ",
    imgArr: [founder2, priyanka1, priyanka2, priyanka3, priyanka4],
    text: `<p>In her career spanning over 25 years, she has held various leadership positions. She has created award-winning events and campaigns and has been the architect of many international award-winning media campaigns like "Save Our Tigers," "Greenathon," “Our Girls, Our Pride,” "Support My School," "Banega Swachh India," "Mission Paani," and “Marks for Sports,” to name a few.</p>
    <p>She was CEO of Forbes India and President - Marketing and Special Projects at Network18 Group. She has also been the Chief Revenue and Marketing Officer at NDTV Group. Priyanka has also led events and campaign verticals in NDTV and Network18 groups which included trusted brands like CNN News18 and CNBC TV.</p>
    <p>She has won several national and international awards for her work, including the Commonwealth Broadcasting Awards in Johannesburg (CBA) and the One World Media Award for the best brand campaign with a social message. Her campaign with the Gates Foundation on maternal and child health won Gold at the New York Film Festival. Priyanka also represented India at the First BRICS Media Summit in Beijing in 2015 and was invited to speak at the World Economic Forum at Davos for her campaign on water. She has completed the Advanced Management Program at Harvard Business School, Boston. Priyanka believes that through university sports, we can ignite change that holds the potential to transform the landscape of sports in India from the ground up.</p>
    `,
  },
  {
    name: "Saurav Banerjee",
    img: Saurav,
    designation: "Co-CEO & CFO of NDTV Group",
    imgArr: [founder3],
    text: `<p>He has held several leadership roles in Management and Finance over the last couple of decades. He has also been a Venture Capitalist and a Sports Tech entrepreneur. His passion and vision for Sports is well documented as the Founder and MD of MyySports, one of India's fastest growing Sports Tech platforms.</p>

<p>Saurav was the Co-CEO & CFO of NDTV Group. He was also a Venture Capitalist with Kalaari, a leading VC firm. He has vast experience in setting up new ventures, managing and realigning operations, and raising capital. Saurav is a Chartered Accountant and started his journey with PwC in its Global Capital Market Group. He has completed the Advanced Management Program at the Harvard Business School, Boston.</p>

<p>Saurav believes that despite the immense talent that resides within our country, many aspiring athletes face hurdles in accessing proper training, facilities, and opportunities. Through University Sports, he aims to make a lasting impact on the lives of young athletes and contribute to the sporting legacy of our nation. In 2013, NDTV organised University Cricket Championship (Rohinton Baria) for NDTV in partnership with AIU. Priyanka, Dhiraj, and Saurav led the team which implemented this initiative. The tournament was a huge success and was televised on Star Sports, which had a viewership of 100 million.</p>
`,
  },
];

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};

export const Mobileheights = ["h-56", "h-40", "h-full"];
export const heights = ["h-80", "h-96", "h-full"];

export const service = [
  {
    name: "Tournaments & Leagues",
    img: service1,
    text: "Utilizing digital tools and analytics to design and manage high-impact competitive events -- offering structured opportunities for emerging talent while optimizing event operations and visibility.",
    icon: <TbTournament />,
  },
  {
    name: "Original Sports IPs",
    img: service2,
    text: "Developing innovative, data-enriched sports properties that blend storytelling, interactivity, and brand potential to capture audience attention and deliver long-term value.",
    icon: <FaBrain />,
  },
  {
    name: "Community Campaigns",
    img: service3,
    text: "Driving tech-enabled grassroots programs that promote sports awareness, inclusion, and participation -- supported by digital outreach, gamification, and measurable impact metrics.",
    icon: <IoPeople />,
  },
  {
    name: "Sports Consultancy",
    img: service4,
    text: "Providing data-driven insights and customized digital solutions to modernize sports management, enhance operational efficiency, and support scalable growth strategies.",
    icon: <FaUserTie />,
  },
  {
    name: "Sports Social Network",
    img: service5,
    text: "Leveraging advanced technology to create a dynamic digital platform that connects athletes, fans, and stakeholders -- enabling real-time interaction, performance tracking, and community engagement within a dedicated sports ecosystem.",
    icon: <MdOutlineSportsCricket />,
  },
];
export const projects = [
  {
    title: "European T20 Premier League (ETPL)",
    text: "Sanctioned by the ICC, the ETPL is set to redefine cricket in Europe with the continent's first annual T20 franchise tournament - a groundbreaking collaboration between the cricket boards of Ireland, Scotland, and the Netherlands, uniting tradition, ambition, and a shared passion for the game.",
    img: gallery10,
    link: "https://etplofficial.com/",
  },
  {
    title: "Global Cricket Forum",
    text: "The Global Cricket Forum is a first-of-its-kind global convening that brings together the most influential voices across cricket, business, media, investment, tourism, and culture. The Forum aims to become the definitive space for unlocking cricket's full potential - as a business, a cultural force, and a driver of global influence.",
    img: project_2,
    link: "https://globalcricketforum.com",
  },
];

export const headerMenu = [
  { name: "Home", link: "/" },
  { name: "About Us", link: "/about" },
  { name: "Services", link: "/services" },
  // { name: "Team", link: "/team" },
  { name: "Founders", link: "/founder" },
  { name: "Pics", link: "/gallery" },
  { name: "Media", link: "/media" },
];

export const homeSwiperBreakpoints = {
  0: {
    slidesPerView: 2,
    spaceBetween: 20,
  },
  640: {
    slidesPerView: 3,
    spaceBetween: 20,
  },
  768: {
    slidesPerView: 3,
    spaceBetween: 30,
  },
  1024: {
    slidesPerView: 4,
    spaceBetween: 20,
  },
  1280: {
    slidesPerView: 5,
    spaceBetween: 20,
  },
};
export const founderBreakpoints = {
  0: {
    slidesPerView: 2,
    spaceBetween: 10,
  },
  640: {
    slidesPerView: 3,
    spaceBetween: 10,
  },
  768: {
    slidesPerView: 3,
    spaceBetween: 10,
  },
  1024: {
    slidesPerView: 4,
    spaceBetween: 10,
  },
  1280: {
    slidesPerView: 5,
    spaceBetween: 20,
  },
};
