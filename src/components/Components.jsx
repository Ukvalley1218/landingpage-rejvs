import React, { useState } from 'react';
// import bookimage from '../assets/bookimg.png'
import bgimage from '../assets/bgimage.jpg'
import bookimages1 from '../assets/bookimage.png'
import { Download, HandshakeIcon, Settings, ShieldCheck, Code, Check, Sprout, LineChart, ArrowUpRight, Network, LandmarkIcon, HeartHandshake, Lightbulb } from 'lucide-react';
import { KeyRound } from "lucide-react";
import logo from '../assets/logo.webp'
import video1 from '../assets/book5.mp4'
// import img3 from '../assets/'
import img3 from '../assets/v1.png'
import imgg1 from '../assets/joint venture (1).webp'
// import { Users } from 'lucide-react';
import frameBg from "../assets/Frame 40029.png"; // adjust extension if needed

import { Star, Users, BookOpen, Handshake, FileSignature, Heart, Award, CheckCircle, CircleCheck, Rocket, Target, Shield, ArrowRight, Menu, X, Globe, Quote, Brain, ShoppingCart, Play, Building2, Fence, ChartCandlestick } from 'lucide-react';
import { Plus } from 'lucide-react';
import image2 from '../assets/real_estate_joint_ventures.webp'
import image3 from '../assets/DSC04500 (1) 1.png'
// import cornerstroke from '../assets/Container (8).png'
import { Clock, RefreshCw, TrendingUp, BarChart3 } from 'lucide-react';
import cornerStroke from '../assets/Container (8).png'
// import award1 from '../assets/Icon Of UAE 1.png'
// import award2 from '../assets/heroimages2.png'
// import award3 from '../assets/heroimages3.png'
import image from '../assets/image.png'
import book from '../assets/Cover Page ( Simplified ) - The A to Z of Dubai Real Estate (8) 1.png'
import borderFrame from '../assets/boximage.png'
import bookImage from '../assets/real_estate_joint_ventures.webp'
import ratingImage from '../assets/rating.png'
import learned from '../assets/Group 1952.png'
import award1 from '../assets/Icon Of UAE 1.png'
import award2 from '../assets/heroimages2.png'
import award3 from '../assets/Awards/40 Under 40 – 2024.jpg'
import award4 from '../assets/Awards/Business Icons of the Year 2025.jpg'
import award5 from '../assets/Awards/Indo Global Awards 2025.jpg'
import award6 from '../assets/Awards/Most Influential CEOs 2025 Awards.jpg'
import award7 from '../assets/Awards/Ph.D. in Guerrilla Marketing.png'
import award8 from '../assets/Awards/Super 30 Visionary Leaders To Watch in 2025.jpg'
import award9 from '../assets/Awards/The Leader Behind An Admirable Company 2025 .jpg'
import award10 from '../assets/Awards/UAE Business Leader of the Year 2025 awards .jpg'
import award11 from '../assets/Awards/img (14).webp'
import { useLocation } from 'react-router-dom';


// ---- COLOR PALETTE USED IN SECTION ----
const COLORS = {
  primary: "#5586B0",                         // Main accent and brand color
  bannerGradient: "linear-gradient(90deg, #FFFECE 0%, #C89B3C 100%)", // Blue gradient
  iconBg: "rgba(85,134,176,0.12)",            // Soft blue tint for icon backgrounds
  cardBg: "rgba(255,255,255,0.8)",            // Light, semi-transparent card background
  cardText: "rgba(32,52,74,1)",               // Deep blue for card text
  btnBg: "#C89B3C",                           // Button solid blue
  btnText: "rgba(255,255,255,1)",             // Button text: white
  btnBorder: "#406890",                       // Button border: darker blue
  subtitle: "#0D0D0D",                        // Subtitle: bold blue tone
  heading: "#C89B3C",
  icon: "black",                          // Heading: main blue
};
const awardsRow1 = [
    { img: award1, label: "Iconic Power Couple of the UAE 2025 by the India Today Group" },
    { img: award2, label: "The Economic Times Indo Global Leaders 2025" },
  ];

  const awardsRow2 = [
    { img: award3, label: "40 Under 40 – 2024" },
    { img: award4, label: "Business Icons of the Year 2025" },
    { img: award5, label: "Indo Global Awards 2025" },
    { img: award6, label: "Most Influential CEOs 2025 Awards" },
    { img: award7, label: "PhD in Guerrilla Marketing" },
    { img: award8, label: "Super 30 Visionary Leaders To Watch in 2025" },
    { img: award9, label: "The Leader Behind An Admirable Company 2025" },
    { img: award10, label: "UAE Business Leader of the Year 2025" },
    { img: award11, label: "World Class Visionaries: Leadership Beyond Borders" },
  ];
const benefits = [
    { text: 'Access large-scale projects' },
    { text: 'Reduce financial exposure' },
    { text: 'Partner with credible developers' },
    { text: 'Build long-term wealth' }
  ];
   const messages = [
  { text: "Limited Stock", icon: "🛒" },
  { text: "Fast Delivery", icon: "🚚" },
  { text: "Bestseller Book", icon: "⭐" },
  { text: "10,000+ Readers", icon: "📚" },
  { text: "Ships Worldwide", icon: "🌍" },
  { text: "Top Rated", icon: "🔥" },
  { text: "Entrepreneur's Pick", icon: "💼" },
  { text: "Instant eBook Access", icon: "⚡" }
];

const MarqueeContent = () => {
  return (
    <>
      {messages.map((item, index) => (
        <span
          key={index}
          className="inline-flex items-center text-black mx-6 font-medium hover:-translate-y-0.5  transition-transform whitespace-nowrap"
        >
          <span className="text-[20px]">{item.icon}</span>
          <span className="ml-2 font-semibold">{item.text}</span>
        </span>
      ))}
    </>
  );
};
const faqs = [
  {
    question: "Who is this book for?",
    answer:
      "This book is for anyone interested in real estate investing—beginners, aspiring investors, family office professionals, or seasoned entrepreneurs. Whether you're building your first portfolio or optimizing existing investments, the book simplifies real estate strategies so readers from all backgrounds can benefit."
  },
  {
    question: "Do I need prior real estate experience to understand the book?",
    answer:
      "No prior real estate experience is required. The book explains concepts in simple, practical language while still offering deep insights for experienced professionals. It’s beginner-friendly but valuable for all knowledge levels."
  },
  {
    question: "Is the book based on real examples?",
    answer:
      "Yes. The book includes real-world examples, case studies, and practical scenarios drawn from actual real estate investments. These examples help readers understand how successful investors evaluate deals, manage risks, and build long-term portfolios."
  },
  {
    question: "What exactly will I learn from this book?",
    answer:
      "You’ll learn how to evaluate properties, assess risks, structure deals, build cash-flowing portfolios, understand market cycles, negotiate effectively, raise capital, and apply professional investing frameworks used by top investors. The book breaks complex strategies into simple, actionable steps."
  },
  {
    question: "Does the book cover Dubai-specific regulations?",
    answer:
      "Yes, the book touches on Dubai-specific real estate considerations such as regulatory frameworks, market dynamics, investment rules, and the unique factors that make Dubai attractive for global investors. While strategies are globally applicable, Dubai-based readers will find tailored insights."
  },
  {
    question: "How is this book different from other real estate guides?",
    answer:
      "Unlike typical real estate books that focus only on buying and selling properties, this guide explains professional-level strategies in a simplified way. It emphasizes long-term investment thinking, risk management, wealth creation, and proven frameworks used by serious investors—not just quick tips or trends."
  },
  {
    question: "Can this book help me raise capital or find partners?",
    answer:
      "Yes. The book explains how to structure partnerships, present deals to investors, build credibility, and raise capital ethically and professionally. While it doesn't guarantee funding, it equips you with the knowledge and strategies needed to attract partners and investors."
  }
];
;


const modules = [
  {
    part: "PART 01",
    number: "01",
    title: "Understanding JVs in Dubai",
    icon: Lightbulb,
    points: [
      "What a Joint Venture is & why Dubai is the world’s best JV market.",
      "Key players: Developers, Investors, Financiers & Landowners.",
      "Types of JV structures: equity, debt, hybrid & SPVs.",
      "How Dubai’s regulations protect your investment.",
    ],
  },
  {
    part: "PART 02",
    number: "02",
    title: "Structuring Your First JV",
    icon: Handshake,
    points: [
      "How to find the right partner.",
      "How to evaluate track record, expertise & risk profile.",
      "The Principal vs Capital Investor framework.",
      "How to negotiate clear roles & responsibilities.",
    ],
  },
  {
    part: "PART 03",
    number: "03",
    title: "Managing the JV",
    icon: Settings,
    points: [
      "How to draft a winning Joint Venture Agreement.",
      "Legal steps to protect your investment.",
      "Dispute resolution, exit clauses, equity & profit sharing.",
      "Day-to-day management, reporting & governance.",
    ],
  },
  {
    part: "PART 04",
    number: "04",
    title: "Scaling Your Portfolio",
    icon: Sprout,
    points: [
      "Securing financing (bank loans, equity & hybrid structures).",
      "Managing risk in Dubai’s fast-changing market.",
      "Expanding beyond Dubai using JV models.",
      "Best practices used by world-class developers.",
    ],
  },
];
const links = [
  {
    id: 1,
    link: "About the Book",
    src: "#about-book"
  },
  {
    id: 2,
    link: "About the Author",
    src: "#about-author"
  },
  {
    id: 3,
    link: "Reader Reviews",
    src: "#reader-reviews"
  },
  {
    id: 4,
    link: "FAQs",
    src: "#faqs"
  },


]
const testimonials = [
  {
    rating: "9.9",
    quote:
      "“This book transformed how we approach partnerships. The frameworks are practical and the legal insights invaluable for the Dubai market.”",
    name: "Ahmed Al-Maktoum",
    role: "Real Estate Developer, Dubai",
  },
  {
    rating: "9.9",
    quote:
      "“Dr. Mamata Jain’s expertise shines through every page. I’ve successfully structured two JVs using the templates and strategies from this book.”",
    name: "Priya Sharma",
    role: "UHNI Investor, India", 
  },
  {
    rating: "9.9",
    quote:
      "“A comprehensive guide that covers everything from partner selection to exit strategies. Essential reading for serious real estate investors.”",
    name: "Michael Chen",
    role: "Family Office Director, Singapore",
  },
];
const cards = [
  {
    icon: LineChart,
    title: "Access Larger Projects",
    text: "Unlock large ticket residential, commercial complexes, and large real estate communities that would be impossible solo.",
  },
  {
    icon: Shield,
    title: "Reduce Financial Exposure",
    text: "Share risks intelligently while maintaining control and protecting your investment capital.",
  },
  {
    icon: HeartHandshake,
    title: "Partner with Credibility",
    text: "Build strategic relationships with proven developers and investors with aligned goals.",
  },
  {
    icon: BarChart3,
    title: "Grow with Structure",
    text: "Follow proven frameworks that protect your interests and maximise long-term returns.",
  },
];
const chapters = [
  {
    number: '01',
    title: 'The Mindset Behind Powerful Partnerships',
    description: 'Why the world’s smartest investors don’t build alone and how collaboration unlocks opportunities that capital alone never can.'
  },
  {
    number: '02',
    title: 'Finding the Right Partner for the Right Deal',
    description: 'A practical roadmap to evaluate credibility, expertise, ethics, and alignment before you enter any Joint Venture.'
  },
  {
    number: '03',
    title: 'Structuring a JV That Protects Everyone',
    description: 'From equity splits to responsibilities, SPVs, compliance, and deal terms learn how to design a partnership that feels safe, fair, and future-proof.'
  },
  {
    number: '04',
    title: 'The Legal Foundation of a Successful JV',
    description: 'A simple, action-focused breakdown of agreements, clauses, due diligence, and Dubai-specific regulations every investor must know.'
  },
  {
    number: '05',
    title: 'Managing the JV Like a Professional Developer',
    description: 'Discover how reporting systems, communication rhythms, progress tracking, and financial controls keep your partnership strong and conflict-free.'
  },
  {
    number: '06',
    title: 'Scaling From One JV to a Portfolio of Profitable Deals',
    description: 'How to replicate your success, take on bigger projects, attract better partners, and grow your real estate wealth with confidence.'
  }
];


// ---- END COLOR PALETTE ----

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <g>
      <circle cx="9.5" cy="9.5" r="9.5" fill="rgba(255,255,255,0)" />
      <path d="M3 5H4.5L6.7 13.1C6.84877 13.6882 7.37675 14.1001 7.98701 14.1H15.35C15.9144 14.0991 16.4125 13.729 16.5567 13.1791L18 7.75H5.1"
        stroke="#2e2206" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8.45" cy="16" r="1.05" fill="#2e2206" />
      <circle cx="15.1" cy="16" r="1.05" fill="#2e2206" />
      <rect x="9.3" y="8" width="1.5" height="3.1" rx="0.7" fill="#2e2206" />
    </g>
  </svg>
);

export default function DubaiWealthHero() {
  const [openIndex, setOpenIndex] = useState(null);
  const location = useLocation();
const params = new URLSearchParams(location.search);

// 📌 GET VALUES
const reference = params.get("reference") || "direct";
const utm_source = params.get("utm_source") || sessionStorage.getItem("utm_source") || null;
const utm_medium = params.get("utm_medium") || sessionStorage.getItem("utm_medium") || null;
const utm_campaign = params.get("utm_campaign") || sessionStorage.getItem("utm_campaign") || null;
const utm_content = params.get("utm_content") || sessionStorage.getItem("utm_content") || null;

// 📌 STORE IN SESSION
sessionStorage.setItem("reference", reference);
if (utm_source) sessionStorage.setItem("utm_source", utm_source);
if (utm_medium) sessionStorage.setItem("utm_medium", utm_medium);
if (utm_campaign) sessionStorage.setItem("utm_campaign", utm_campaign);
if (utm_content) sessionStorage.setItem("utm_content", utm_content);

// use ref value
const ref = sessionStorage.getItem("reference") || "direct";
  const toggleFAQ = (index) => {
  setOpenIndex(openIndex === index ? null : index);
};
  return (
    <div className="h-full w-full -mb-10">
      <style>{`
        /* Mobile Responsive Styles */
        @media (max-width: 768px) {
          .marquee-mobile {
            font-size: 13px !important;
            margin-left: 7px !important;
            margin-right: 7px !important;
          }
          .hero-heading {
            font-size: 2rem !important;
            line-height: 2.35rem !important;
            margin-bottom: 16px !important;
            padding: 0 10px !important;
          }
          .hero-subtitle {
            font-size: 1rem !important;
            line-height: 1.4rem !important;
            width: 95vw !important;
            max-width: 100% !important;
            word-break: break-word;
            padding: 0 10px !important;
            margin-bottom: 24px !important;
          }
          .feature-icons-row {
            flex-direction: column !important;
            align-items: center !important;
            gap: 12px !important;
            padding: 0 10px !important;
            margin-bottom: 24px !important;
          }
          .feature-card {
            width: 95vw !important;
            max-width: 320px !important;
            height: 60px !important;
            padding: 12px 16px !important;
            margin: 0 auto !important;
            gap: 12px !important;
          }
          .feature-card span:last-child {
            font-size: 16px !important;
            width: auto !important;
            flex: 1 !important;
          }
          .hero-cta-row {
            flex-direction: column !important;
            gap: 12px !important;
            padding: 0 10px !important;
            margin-bottom: 30px !important;
          }
          .hero-btn, .hero-btn-trailer {
            width: 95vw !important;
            max-width: 320px !important;
            font-size: 16px !important;
            height: 48px !important;
            border-radius: 8px !important;
            margin: 0 auto !important;
          }
          .book-row {
            min-height: 300px !important;
            height: auto !important;
            margin-bottom: 30px !important;
            padding: 0 10px !important;
          }
          .book-viewer {
            width: 100% !important;
            display: flex !important;
            justify-content: center !important;
          }
          .book-viewer img {
            width: 268px !important;
            height: 350px !important;
            object-fit: cover !important;
          }
          .rating-badge {
            position: static !important;
            margin: 20px auto 0 auto !important;
            display: flex !important;
            justify-content: center !important;
            transform: none !important;
            padding: 12px 20px 8px 20px !important;
          }
          .rating-badge span:first-child {
            font-size: 18px !important;
          }
          .rating-badge span:last-child {
            font-size: 14px !important;
          }
          
          /* Reduced background image spread for mobile */
          .bg-image-container {
            background-size: 60% !important;
          }
          
          /* Reduced book blur background for mobile */
          .book-blur-bg {
            width: 300px !important;
            height: 300px !important;
            filter: blur(30px) !important;
          }
        }
          
        /* Extra small devices */
        @media (max-width: 380px) {
          .hero-heading {
            font-size: 1.8rem !important;
            line-height: 2.1rem !important;
          }
          .hero-subtitle {
            font-size: 0.9rem !important;
            line-height: 1.3rem !important;
          }
          .feature-card {
            height: 55px !important;
            padding: 10px 14px !important;
          }
          .feature-card span:last-child {
            font-size: 15px !important;
          }
          .hero-btn, .hero-btn-trailer {
            height: 45px !important;
            font-size: 15px !important;
          }
          .book-viewer img {
            width: 180px !important;
            height: 320px !important;
          }
          
          /* Further reduced background for extra small screens */
          .bg-image-container {
            background-size: 70% !important;
          }
          
          .book-blur-bg {
            width: 250px !important;
            height: 250px !important;
            filter: blur(25px) !important;
          }
        }

        /* iPhone SE Specific Button Styles Only (320px-375px) */
        @media (max-width: 375px) {
          .feature-card {
            width: 239px !important;
            max-width: 280px !important;
            height: 50px !important;
            padding: 10px 12px !important;
            gap: 10px !important;
          }
          .feature-card span:last-child {
            font-size: 14px !important;
          }
          .feature-card span:first-child {
            min-width: 28px !important;
            min-height: 28px !important;
            font-size: 16px !important;
          }
          .hero-btn, .hero-btn-trailer {
            width: 239px !important;
            max-width: 280px !important;
            height: 42px !important;
            font-size: 14px !important;
            margin: 0 auto !important;
          }
        }

        /* Desktop styles remain unchanged */
        @media (min-width: 769px) {
          .hero-heading {
            font-size: 65px !important;
            line-height: normal !important;
          }
          .hero-subtitle {
            font-size: 18px !important;
            line-height: 28px !important;
            width: 890px !important;
          }
          .feature-icons-row {
            flex-direction: row !important;
            gap: 24px !important;
          }
          .feature-card {
            width: 270px !important;
            height: 72px !important;
          }
          .hero-cta-row {
            flex-direction: row !important;
            gap: 16px !important;
          }
          .hero-btn, .hero-btn-trailer {
            width: 265px !important;
            height: 52px !important;
          }
          .book-viewer img {
            width: 451px !important;
            height: 600px !important;
          }
          .rating-badge {
            position: absolute !important;
            bottom: 24px !important;
            right: -40px !important;
          }
          
          /* Desktop background settings */
          .bg-image-container {
            background-size: cover !important;
          }
        }
      `}</style>

      {/* Limited Stock Banner */}
      <div
        className="w-full py-[6px] bg-gradient-to-r from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] overflow-hidden"
        style={{ background: COLORS.bannerGradient }}
      >
        <div className="flex items-center gap-2 text-[14px] sm:text-[16px] md:text-[18px] font-medium overflow-hidden py-2 ">
  <div className="animate-marquee inline-flex whitespace-nowrap">
    {[...Array(3)].map((_, i) => (
      <MarqueeContent key={i} />
    ))}
  </div>
  
  

      </div>
        <style>
          {`
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              min-width: 200%;
              animation: marquee 15s linear infinite;
            }
          `}
        </style>
      </div>
      

      {/* Background Image Section */}


      {/* Hero Section */}
    {/* Hero Section */}
<div
  className="w-full mx-auto pt-8 md:pt-12 lg:py-16 text-center relative z-10"
  style={{
    backgroundImage: `url(${frameBg})`,
    backgroundSize: "cover",
    backgroundRepeat: "repeat",
    backgroundPosition: "center",
  }}
>
  {/* Main Heading SVG */}
 <div className="text-center -mt-8 md:mt-10 lg:mt-10 xl:mt-0 px-2">
  <div className="inline-block max-w-full overflow-hidden">
    <div className="bg-black py-6 px-4 border  rounded-full">
      <div className="max-w-4xl  mx-auto flex items-center  justify-center gap-3 sm:gap-8 flex-wrap">
        {/* Trusted by UHNIs */}
        <div className="flex items-center gap-3 w-[250px]">
          <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-6 h-6 text-black" />
          </div>
          <span className="text-white text-lg font-medium">
            Trusted by UHNIs
          </span>
        </div>

        {/* Divider */}
        <div className="h-12 w-px bg-[#D4AF37] hidden sm:block"></div>

        {/* Used by Developers */}
        <div className="flex items-center gap-3 w-[250px]">
          <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] flex items-center justify-center flex-shrink-0">
            <Code className="w-6 h-6 text-black" />
          </div>
          <span className="text-white text-lg -ml-8 sm:ml-0 font-medium">
            Used by Real Estate Developers
          </span>
        </div>

        {/* Divider */}
        <div className="h-12 w-px bg-[#D4AF37] hidden sm:block"></div>

        {/* Proven Results */}
        <div className="flex items-center gap-3 w-[250px]">
          <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6 text-black" />
          </div>
          <span className="text-white text-lg font-medium">
            Proven Results
          </span>
        </div>
      </div>
    </div>
  </div>
</div>
  {/* Main Heading Text */}
  <div className="w-full px-4 md:px-6 mt-0 md:mt-5">
    <h1
      className="
        hero-heading
        font-bold text-white mb-6 md:mb-8
        text-2xl sm:text-3xl md:text-[45px] lg:text-[45px] 
        text-center leading-tight
        max-w-[95%] sm:max-w-[90%] md:max-w-[85%] lg:max-w-[1108px] 
        mx-auto 
      "
      style={{ fontFamily: "Libre Baskerville", letterSpacing: '1.2px'}}
    >
      The Blueprint{" "}
      <span className='bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] bg-clip-text text-transparent'>
        Use to Build Bigger, Safer{" "}
      </span>
      & More Profitable Real Estate Portfolios
    </h1>
  </div>

  {/* Subtitle */}
  <div className="mt-4 md:mt-6 lg:mt-8 px-4">
    <p
      className="
        hero-subtitle
        mx-auto text-center capitalize mb-6 md:mb-8
        text-xs sm:text-sm md:text-base lg:text-[18px]
        max-w-[95%] sm:max-w-[90%] md:max-w-[720px] lg:max-w-[890px]
        leading-relaxed
      "
      style={{
        fontFamily: "Inter, sans-serif",
        fontWeight: 400,
        letterSpacing: "-0.3px",
        color: 'white',
      }}
    >
      Your proven roadmap to structure smarter partnerships and unlock high-value opportunities in Dubai.
    </p>
  </div>

  {/* CTA Buttons */}
  <div className="flex cursor-pointer z-50 md:mt-10 flex-col sm:flex-row justify-center items-center gap-4 md:gap-6 mb-8 md:mb-5 px-4">
    {/* Hard Copy Button */}
    <button
      onClick={() => (window.location.href = `/books/rejvs/checkout?type=hardcopy&reference=${ref}`)}
      className="
        flex items-center cursor-pointer animate-bounce justify-center gap-2 
        rounded-lg bg-gradient-to-b from-[#D4AF37] via-[#F4E4B8] to-[#D4AF37] 
        hover:from-[#fff] hover:to-[#f2f2f2]
        px-4 sm:px-6 py-3 md:py-3 
        text-black font-medium 
        text-sm sm:text-base md:text-[18px] cursor-pointer
         transition-opacity
        w-full sm:w-auto min-w-[240px] max-w-[320px]
        animate-bounce
      "
    >
      <span>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_6205_6026)">
            <path d="M11 6.41797V19.2513" stroke="black" strokeWidth="1.83323" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2.74865 16.4992C2.50554 16.4992 2.2724 16.4027 2.1005 16.2308C1.9286 16.0589 1.83203 15.8257 1.83203 15.5826V3.66662C1.83203 3.42351 1.9286 3.19037 2.1005 3.01847C2.2724 2.84657 2.50554 2.75 2.74865 2.75H7.33172C8.30413 2.75 9.23671 3.13629 9.92430 3.82388C10.6119 4.51148 10.9982 5.44405 10.9982 6.41646C10.9982 5.44405 11.3845 4.51148 12.0721 3.82388C12.7597 3.13629 13.6922 2.75 14.6646 2.75H19.2477C19.4908 2.75 19.724 2.84657 19.8959 3.01847C20.0678 3.19037 20.1643 3.42351 20.1643 3.66662V15.5826C20.1643 15.8257 20.0678 16.0589 19.8959 16.2308C19.724 16.4027 19.4908 16.4992 19.2477 16.4992H13.748C13.0187 16.4992 12.3193 16.7889 11.8036 17.3046C11.2879 17.8203 10.9982 18.5198 10.9982 19.2491C10.9982 18.5198 10.7085 17.8203 10.1928 17.3046C9.67708 16.7889 8.97764 16.4992 8.24834 16.4992H2.74865Z" stroke="black" strokeWidth="1.83323" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <defs>
            <clipPath id="clip0_6205_6026">
              <rect width="21.9988" height="21.9988" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </span>
      Get Your Hard Copy Now
    </button>

    {/* eBook Button */}
    <button
      onClick={() => (window.location.href = `/books/rejvs/checkout?type=ebook&reference=${ref}`)}
      className="
        flex items-center cursor-pointer animate-bounce justify-center gap-2 
        rounded-lg bg-gradient-to-b from-[#D4AF37] via-[#F4E4B8] to-[#D4AF37] 
        hover:from-[#fff] hover:to-[#f2f2f2]
        px-4 sm:px-6 py-3 md:py-3 
        text-black font-medium 
        text-sm sm:text-base md:text-[18px] cursor-pointer
         transition-opacity
        w-full sm:w-auto min-w-[240px] max-w-[320px]
        animate-bounce
      "
    >
      <Download className="h-5 w-5 mr-2" />
      Get Your Digital Copy Now
    </button>
  </div>

  {/* Stats Cards and Book Image - Mobile/Tablet Layout */}
 <div className="lg:hidden px-4 mt-0 md:mt-10">
  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 max-w-2xl mx-auto ">
    
    {/* LEFT card */}
   

    <div className="relative flex items-center justify-center gap-8 lg:gap-16">
          {/* LEFT Card - 500+ Investors Trained */}
          <div className="
            flex flex-col items-center justify-center
            w-[140px] sm:w-[160px] h-[140px] sm:h-[160px]
            rounded-2xl bg-[#141414] text-white
            shadow-[0_20px_60px_rgba(0,0,0,0.85)]
            border border-white/5
          ">
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] mb-3">
              <Users className="h-6 sm:h-7 w-6 sm:w-7 text-black" />
            </div>
            <p className="text-xl sm:text-2xl font-bold mb-1">
              500+
            </p>
            <p className="text-xs sm:text-sm text-white/70">
              Investors Trained
            </p>
          </div>

          {/* CENTER - Book Image */}
         <div className="relative w-full max-w-[160px] xl:w-[420px] xl:h-[440px] sm:max-w-[280px]  md:max-w-[300px]">
  <img 
    loading="lazy"
    src={bookImage}
    alt="Book preview"
    className="w-full h-auto object-cover -mt-5 mb-10"
    style={{
      filter: 'drop-shadow(0 20px 80px rgba(212, 175, 55, 0.4)) drop-shadow(0 0 40px rgba(212, 175, 55, 0.3))'
    }}
  />
            
  {/* Rating Badge */}
  <img
    loading="lazy"
    src={ratingImage}
    alt="4.9 Rating"
    className="absolute -top-7 md:-right-5 md:-top-2 -right-4 md:w-16 md:h-16 w-12 h-12 object-contain"
    style={{
      filter: 'drop-shadow(0 0 40px rgba(212, 175, 55, 0.6))'
    }}
  />
</div>

          {/* RIGHT Card - AED 2B+ Projects Guided */}
          <div className="
            flex flex-col items-center justify-center
            w-[140px] sm:w-[160px] h-[140px] sm:h-[160px]
            rounded-2xl bg-[#141414] text-white
            shadow-[0_20px_60px_rgba(0,0,0,0.85)]
            border border-white/5
          ">
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] mb-3">
              <ArrowUpRight className="h-6 sm:h-7 w-6 sm:w-7 text-black" />
            </div>
            <p className="text-xl sm:text-2xl font-bold mb-1">
              AED 500M+ AUM
            </p>
            <p className="text-xs sm:text-sm text-white/70">
              Projects Guided
            </p>
          </div>
        </div>
        </div>
        </div>


  {/* Desktop Layout (lg and above) - unchanged */}
  <section className="relative w-full mt-10 md:mt-16 hidden lg:block">
    {/* Top background area */}
    <div
      className="
        w-full
        h-[380px] 
        bg-[url('/path/to/your/top-bg.png')]
        bg-cover bg-center
      "
    >
      {/* optional top content (hero background) */}
    </div>

    {/* Full-height area that contains rest of section content */}
    <div
      className="w-full bg-white pt-0"
      style={{
        background: `
          radial-gradient(
            circle at top,
            rgba(212, 175, 55, 0.45) 0%,
            rgba(244, 228, 184, 0.25) 22%,
            rgba(255, 255, 255, 1) 60%
          )
        `,
      }}
    >
      {/* other content that sits below the image (if any) */}
    </div>

    {/* ABSOLUTE centered image (desktop only) */}
      <div className="relative w-full max-w-[220px] sm:max-w-[360px] md:max-w-[310px] -mt-105 mx-auto">
      {/* Book Image */}
      <img 
        loading="lazy"
        src={bookImage}
        alt="Book preview"
        className="w-full h-auto object-contain"
        style={{
          filter: 'drop-shadow(0 20px 80px rgba(212, 175, 55, 0.4)) drop-shadow(0 0 40px rgba(212, 175, 55, 0.2))'
        }}
      />
      
      {/* Rating Badge Image - Positioned on Top Right */}
      <img
        loading="lazy"
        src={ratingImage}
        alt="4.9 Rating"
        className="absolute top-1 -right-5 w-16 h-16 object-contain"
        style={{
            filter: 'drop-shadow(0 0 277px rgba(212, 175, 55, 0.8))'
          }}
      />
    </div>

    {/* Stats Cards - Desktop Position */}
    <div className="absolute top-[60%] left-[10%] transform -translate-y-1/2 z-20">
      <div className="flex flex-col gap-6">
        {/* Investors Trained Card */}
        <div className="
          flex flex-col items-center justify-center  mt-15
          w-[180px] h-[140px] 
          rounded-[16px] bg-[#141414] text-white 
          shadow-yellow border border-yellow-200
        ">
          <div className="flex h-10 w-10 items-center justify-center rounded-full shadow-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] mb-3 mt-3">
            <Network className="h-5 w-5 text-black" />
          </div>
          <p className="text-[18px] font-semibold leading-none mb-1">500+</p>
          <p className="text-[18px] text-[#6A7282]">Investors Trained</p>
        </div>

        {/* Projects Guided Card */}
        
      </div>
    </div>
        <div className="absolute top-[60%] right-[10%] transform -translate-y-1/2 z-20">

    <div className="
          flex flex-col items-center justify-center 
          w-[180px] h-[150px] 
          rounded-[16px] bg-[#141414] text-white mt-15
          shadow-[0_20px_60px_rgba(0,0,0,0.85)] border border-yellow-200
        ">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] mb-3 mt-3">
            <ArrowUpRight className="h-5 w-5 text-black" />
          </div>
          <p className="text-[18px] font-semibold leading-none mb-1">AED 2B+</p>
          <p className="text-[18px] text-white/70">Projects Guided</p>
        </div>
        </div>
  </section>

  {/* Wave Divider */}
  <div className="relative w-full overflow-hidden mt-[35px] md:mt-[59px]">
    {/* Your wave SVG remains the same */}
    {/* <svg className="block w-full h-[160px]" ...></svg> */}
  </div>
</div>


      {/* Personalized Book Section */}
     <section id='about-book' className="relative py-8 sm:py-10 px-4 sm:px-6 md:px-8 lg:px-20 overflow-hidden">
  {/* Purple gradient background - centered */}
  <div className="absolute inset-0 flex items-start justify-center">
    <div className="w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] lg:w-[150px] lg:h-[150px] rounded-full bg-gradient-to-b from-purple-200 via-purple-100 to-transparent opacity-30 sm:opacity-50 blur-xl sm:blur-2xl"></div>
  </div>
  
  <div className="container mx-auto pt-5 px-4 sm:px-0 relative z-10">
    <div className="max-w-6xl mx-auto text-center mb-12 sm:mb-16 lg:mb-22">
      {/* Fixed Title - Center aligned properly */}
      <h2 className="text-black font-bold leading-tight 
   text-[22px] 
   sm:text-[26px] 
   md:text-[32px] 
   lg:text-[40px] 
   xl:text-[45px] 
   mx-auto 
   mb-4 
   sm:mb-5 
   lg:mb-2
   px-4 sm:px-0
   w-full
   max-w-full
   sm:max-w-[90%]
   md:max-w-[80%]
   lg:max-w-[934px]" 
    style={{ fontFamily: 'Cormorant Garamond', letterSpacing: '-0.01em' }}>
  What is the{" "}
  <span className='text-[#D4AF37]' style={{ fontFamily: 'Cormorant Garamond' }}>
    Real Estate Joint Ventures Simplified
  </span>{" "}
  Book All About?
</h2>
      
      <p className="text-black text-sm sm:text-base md:text-[17px] lg:text-[18px]  max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-4xl mx-auto px-2 sm:px-0">
        A complete, practical playbook to structure, manage, and scale profitable real estate partnerships.
      </p>
    </div>
    <div className="flex flex-col lg:flex-row justify-center xl:-mt-15 items-start lg:items-center gap-6 lg:gap-8 xl:gap-12 -mt-10 sm:-mt-15 lg:-mt-25">
      <div className="flex justify-center lg:justify-start w-full lg:w-[45%] xl:w-[40%]">
        <img loading = "lazy"
          src={image2}
          alt="Personalized Book"
           style={{
          filter: 'drop-shadow(0 20px 80px rgba(212, 175, 55, 0.4)) '
        }}
          className="rounded-lg w-full max-w-[280px] sm:max-w-[350px] md:max-w-[320px] lg:max-w-[450px] xl:max-w-[370px] lg:w-full"
        />
      </div>
      
      <div className="space-y-4 sm:space-y-5 text-black w-full lg:w-[55%] xl:w-[60%]">
        <div className="flex items-start space-x-3 sm:space-x-4 bg-[#0000000D] border border-[#7B4BB633] px-3 sm:px-4 py-3 rounded-lg">
          <div className="mt-1 sm:mt-2 flex-shrink-0 w-10 h-10 rounded-full bg-black flex items-center justify-center">
  <Target className="w-5 h-5 text-white" strokeWidth={2.5} />
</div>

          <div>
            <h3 className="font-ibmplex text-[16px] sm:text-[18px] lg:text-[19px] font-medium mb-1">Master the JV Essentials</h3>
            <p className="text-[14px] sm:text-[15px] lg:text-[16px] text-[#000000CC] text-justify">Understand the fundamentals of Joint Ventures, why they outperform solo investing, and how Dubai's fast-growing market makes collaboration the smartest path to scale.</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3 sm:space-x-4 bg-[#0000000D] border border-[#7B4BB633] px-3 sm:px-4 py-3 rounded-lg">
          <div className="mt-1 sm:mt-2 flex-shrink-0 w-10 h-10 rounded-full bg-black flex items-center justify-center">
  <Building2 className="w-5 h-5 text-white" strokeWidth={2.5} />
</div>

          <div>
            <h3 className="font-ibmplex text-[16px] sm:text-[18px] lg:text-[19px] font-medium mb-1">Structure Deals with Confidence</h3>
            <p className="text-[14px] sm:text-[15px] lg:text-[16px] text-[#000000CC] text-justify">Learn clear, practical frameworks for partner selection, equity splits, responsibilities, legal protection, and agreements that safeguard your investment.</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3 sm:space-x-4 bg-[#0000000D] border border-[#7B4BB633] px-3 sm:px-4 py-3 rounded-lg">
          <div className="mt-1 sm:mt-2 flex-shrink-0 w-10 h-10 rounded-full bg-black flex items-center justify-center">
  <ShieldCheck className="w-6 h-6 text-white" strokeWidth={2.5} />
</div>
          <div>
            <h3 className="font-ibmplex text-[16px] sm:text-[18px] lg:text-[19px] font-medium mb-1">Reduce Risk & Protect Your Capital</h3>
            <p className="text-[14px] sm:text-[15px] lg:text-[16px] text-[#000000CC] text-justify">Use proven checklists, compliance steps, and dispute-prevention systems to minimise uncertainty and create safe, transparent, win-win partnerships.</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3 sm:space-x-4 bg-[#0000000D] border border-[#7B4BB633] px-3 sm:px-4 py-3 rounded-lg">
          <div className="mt-1 sm:mt-2 flex-shrink-0 w-10 h-10 rounded-full bg-black flex items-center justify-center">
  <Rocket className="w-5 h-5 text-white" strokeWidth={2.5} />
</div>
          <div>
            <h3 className="font-ibmplex space-x-3 text-[16px] sm:text-[18px] lg:text-[19px] font-medium mb-1">Build & Scale Profitable JV Projects</h3>
            <p className="text-[14px] sm:text-[15px] lg:text-[16px] text-[#000000CC] text-justify">Apply step-by-step models to launch your first Joint Venture and then replicate it across multiple assets, larger developments, and long-term real estate opportunities.</p>
          </div>
        </div>
      </div>
    </div>
    
    <div className="flex cursor-pointer z-50 xl:mt-2 mt-10 md:mt-10 flex-col sm:flex-row justify-center items-center gap-4 md:gap-6 mb-8 md:mb-10 px-4">
    {/* Hard Copy Button */}
    <button
      onClick={() => (window.location.href = `/books/rejvs/checkout?type=hardcopy&reference=${ref}`)}
      className="
        flex items-center cursor-pointer animate-bounce justify-center gap-2 
        rounded-lg bg-gradient-to-b from-[#D4AF37] via-[#F4E4B8] to-[#D4AF37] 
        hover:from-[#fff] hover:to-[#f2f2f2]
        px-4 sm:px-6 py-3 md:py-3 
        text-black font-medium 
        text-sm sm:text-base md:text-[18px] cursor-pointer
         transition-opacity
        w-full sm:w-auto min-w-[240px] max-w-[320px]
        animate-bounce
      "
    >
      <span>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_6205_6026)">
            <path d="M11 6.41797V19.2513" stroke="black" strokeWidth="1.83323" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2.74865 16.4992C2.50554 16.4992 2.2724 16.4027 2.1005 16.2308C1.9286 16.0589 1.83203 15.8257 1.83203 15.5826V3.66662C1.83203 3.42351 1.9286 3.19037 2.1005 3.01847C2.2724 2.84657 2.50554 2.75 2.74865 2.75H7.33172C8.30413 2.75 9.23671 3.13629 9.92430 3.82388C10.6119 4.51148 10.9982 5.44405 10.9982 6.41646C10.9982 5.44405 11.3845 4.51148 12.0721 3.82388C12.7597 3.13629 13.6922 2.75 14.6646 2.75H19.2477C19.4908 2.75 19.724 2.84657 19.8959 3.01847C20.0678 3.19037 20.1643 3.42351 20.1643 3.66662V15.5826C20.1643 15.8257 20.0678 16.0589 19.8959 16.2308C19.724 16.4027 19.4908 16.4992 19.2477 16.4992H13.748C13.0187 16.4992 12.3193 16.7889 11.8036 17.3046C11.2879 17.8203 10.9982 18.5198 10.9982 19.2491C10.9982 18.5198 10.7085 17.8203 10.1928 17.3046C9.67708 16.7889 8.97764 16.4992 8.24834 16.4992H2.74865Z" stroke="black" strokeWidth="1.83323" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <defs>
            <clipPath id="clip0_6205_6026">
              <rect width="21.9988" height="21.9988" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </span>
      Get Your Hard Copy Now
    </button>

    {/* eBook Button */}
    <button
      onClick={() => (window.location.href = `/books/rejvs/checkout?type=ebook&reference=${ref}`)}
      className="
        flex items-center cursor-pointer animate-bounce justify-center gap-2 
        rounded-lg bg-gradient-to-b from-[#D4AF37] via-[#F4E4B8] to-[#D4AF37] 
        hover:from-[#fff] hover:to-[#f2f2f2]
        px-4 sm:px-6 py-3 md:py-3 
        text-black font-medium 
        text-sm sm:text-base md:text-[18px] cursor-pointer
         transition-opacity
        w-full sm:w-auto min-w-[240px] max-w-[320px]
        animate-bounce
      "
    >
      <Download className="h-5 w-5 mr-2" />
      Get Your Digital Copy Now
    </button>
  </div>
  </div>
</section>
      {/* Meet The Person Behind The Book */}
      <section id="about-author" className="py-10 -mt-15 xl:-mr-20 md:-mt-22 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl container mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="space-y-6 lg:w-[72%] text-center lg:text-left">
              <h2 style={{ fontFamily: 'Cormorant Garamond' }} className="text-black font-serif text-[32px] sm:text-[40px] lg:text-[40px] font-bold leading-tight">
                Meet The <span className="text-[#C89B3C]">Visionary </span>{" "}
                Behind The Book
              </h2>

              <h3 className="text-[24px] sm:text-[25px] font-bold text-[#101828]">
               <a href="https://DrMamataJain.com" className="underline" target="_blank" rel="noreferrer">
          Dr. Mamata Dhiraj Jain
        </a>
              </h3>

              <ul className="lg:pt-6 space-y-4 text-[#374151] text-justify md:text-[22px] text-sm">
              <li className="flex gap-3">
                <span className="text-[#374151] font-bold mt-1">•</span>
                <div>
                  She is a{" "}
                  <span className="font-bold">
                    Visionary Entrepreneur and Philanthropist
                  </span>
                 , recognised for her transformative work in Dubai’s real estate market.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[#374151] font-bold mt-1">•</span>
                <div>
                  As the managing director of{" "}
                  <span className="font-bold">
                    <span className="font-nunito font-bold">1XL</span>
                  </span>
                  , she has led the company to become a pioneer in sustainable real estate, blending cutting-edge technology with eco-friendly practices to create impactful infrastructure.

                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[#374151] font-bold mt-1">•</span>
                <div>
Her journey from humble beginnings to a leader in the competitive Dubai market reflects her resilience and entrepreneurial spirit.
                </div>
              </li>
            </ul>

            </div>

            <div className="flex justify-center lg:justify-end mb-5 xl:mb-20 -mt-5">
              <img
                src={img3}
                alt="Author"
                className="w-[300px] sm:w-[400px] lg:w-[500px] lg:h-[450px] h-auto xl:w-[550px] xl:ml-5"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Information section */}
      <section className="author-black-section xl:mt-2 bg-[#1C1D20] py-8 sm:py-10 lg:py-10 px-4 sm:px-6 lg:px-0 xl: px-0 mt-8 sm:mt-10 lg:mt-15 lg:mt-[80px]">
  {/* Heading */}
  <center style={{ fontFamily: 'Cormorant Garamond' }} className="author-black-heading text-[24px]  sm:text-[30px] lg:text-[40px] bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] bg-clip-text text-transparent font-bold leading-tight px-2 sm:px-4">
    Beyond the Book: A Legacy of Impact
  </center>
  
  {/* Content */}
  <div className='author-black-content w-full sm:w-full  xl:w-[1258px] h-auto sm:h-auto xl:h-[215px] justify-center mx-auto  text-justify px-2 sm:px-4  mt-4 sm:mt-5 lg:mt-5'>
    <center 
      style={{lineHeight: '1.5'}} 
      className="author-black-text text-[14px] justify-center mx-auto sm:text-[16px] lg:text-[18px] xl:text-[20px] text-white mt-3 sm:mt-4 lg:mt-5 text-justify sm:text-justify text-center leading-relaxed sm:leading-normal"
    >
     Dr. Mamata Dhiraj Jain has been recognised for her academic excellence and pioneering innovations in real estate. She is a TEDx speaker and earned her{" "}
      <span className="bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] bg-clip-text text-transparent font-bold">PhD </span>in 2025 for groundbreaking research on FDI and Dubai’s Property Market Evolution, establishing her as a thought leader in the industry. Through
      <span className="bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] bg-clip-text text-transparent font-bold"> 1XL Infra</span>, she has
      <span className="bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] bg-clip-text text-transparent font-bold"> 4 pending patents & 2 awards</span> for sustainable urban spaces, aiming to transform real estate with eco-friendly solutions that empower communities. Beyond business, her vision extends to the
      <span className="bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] bg-clip-text text-transparent font-bold"> Jainam Jivika Foundation (JJF)</span>, where she champions social welfare, education, healthcare and environmental sustainability.
    </center>
    
    <center className="author-black-text text-[16px] sm:text-[18px] lg:text-[18px] text-white font-bold mt-4 sm:mt-5 lg:mt-5">
      Follow her journey and insights on @MamataJain<span style={{fontFamily: 'Nanospace'}}>1</span>XL
    </center>
  </div>
  
  {/* Social Icons */}
  <center className="author-social-icons flex  flex-wrap justify-center gap-3 sm:gap-3 lg:gap-2 mt-4 sm:mt-5 lg:mt-5 px-2 sm:px-4">
    <a
      href="https://www.instagram.com/MamataJain1XL/"
      className="author-social-icon relative border border-white group w-9 h-9 sm:w-9 sm:h-9 lg:w-8  lg:h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
      aria-label="Instagram"
      target='blank'
    >
      <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
        Instagram
      </span>
      <svg className="w-5 h-5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" fill="white" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    </a>

    <a
      href="https://www.linkedin.com/company/MamataJain1XL/"
      className="author-social-icon relative group w-9 h-9  border border-white sm:w-9 sm:h-9 lg:w-8 lg:h-8 bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
      aria-label="LinkedIn"
      target='blank'
    >
      <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white xl:w-15 xl:h-15 bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
        LinkedIn
      </span>
      <svg className="w-5 h-5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" fill="white" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    </a>

    <a
      href="https://www.facebook.com/MamataJain1XL/"
      className="author-social-icon relative group w-9 h-9 border border-white sm:w-9 sm:h-9 lg:w-8 lg:h-8 bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
      aria-label="Facebook"
      target='blank'
    >
      <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
        Facebook
      </span>
      <svg className="w-5 h-5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" fill="white" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    </a>

    <a
      href="https://www.youtube.com/@MamataJain1XL"
      className="author-social-icon relative group  border border-white w-9 h-9 sm:w-9 sm:h-9 lg:w-8 lg:h-8 bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
      aria-label="YouTube"
      target='blank'
    >
      <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
        YouTube
      </span>
      <svg className="w-5 h-5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" fill="white" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    </a>

    <a
     href="https://x.com/MamataJain1XL"
  className="author-social-icon relative border border-white group w-9 h-9 sm:w-9 sm:h-9 lg:w-8 lg:h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
  aria-label="X"
  target='_blank'
>
  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
    X
  </span>
  <svg className="w-5 h-5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" fill="white" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
</a>

    <a
      href="https://www.threads.com/@MamataJain1XL"
      className="author-social-icon relative border border-white group w-9 h-9 sm:w-9 sm:h-9 lg:w-8 lg:h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
      aria-label="Threads"
      target='blank'
    >
      <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
        Threads
      </span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5 sm:w-4 sm:h-4 lg:w-5 lg:h-5"
        viewBox="0 0 16 16"
      >
        <path
          fill="#fff"
          d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
        />
      </svg>
    </a>

    <a
      href="https://www.pinterest.com/MamataJain1XL/"
      className="author-social-icon relative group border border-white w-9 h-9 sm:w-9 sm:h-9 lg:w-8 lg:h-8 bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
      aria-label="Pinterest"
      target='blank'
    >
      <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
        Pinterest
      </span>
      <svg className="w-5 h-5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" fill="white" viewBox="0 0 24 24">
        <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
      </svg>
    </a>
  </center>
  
</section>
<div className="flex cursor-pointer z-50 xl:mt-2 md:mt-10 mt-10 flex-col xl:mt-10 sm:flex-row justify-center items-center gap-4 md:gap-6 mb-8 md:mb-10 px-4">
    {/* Hard Copy Button */}
    <button
      onClick={() => (window.location.href = `/books/rejvs/checkout?type=hardcopy&reference=${ref}`)}
      className="
        flex items-center cursor-pointer animate-bounce justify-center gap-2 
        rounded-lg bg-gradient-to-b from-[#D4AF37] via-[#F4E4B8] to-[#D4AF37] 
        hover:from-[#fff] hover:to-[#f2f2f2]
        px-4 sm:px-6 py-3 md:py-3 
        text-black font-medium 
        text-sm sm:text-base md:text-[18px] cursor-pointer
         transition-opacity
        w-full sm:w-auto min-w-[240px] max-w-[320px]
        animate-bounce
      "
    >
      <span>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_6205_6026)">
            <path d="M11 6.41797V19.2513" stroke="black" strokeWidth="1.83323" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2.74865 16.4992C2.50554 16.4992 2.2724 16.4027 2.1005 16.2308C1.9286 16.0589 1.83203 15.8257 1.83203 15.5826V3.66662C1.83203 3.42351 1.9286 3.19037 2.1005 3.01847C2.2724 2.84657 2.50554 2.75 2.74865 2.75H7.33172C8.30413 2.75 9.23671 3.13629 9.92430 3.82388C10.6119 4.51148 10.9982 5.44405 10.9982 6.41646C10.9982 5.44405 11.3845 4.51148 12.0721 3.82388C12.7597 3.13629 13.6922 2.75 14.6646 2.75H19.2477C19.4908 2.75 19.724 2.84657 19.8959 3.01847C20.0678 3.19037 20.1643 3.42351 20.1643 3.66662V15.5826C20.1643 15.8257 20.0678 16.0589 19.8959 16.2308C19.724 16.4027 19.4908 16.4992 19.2477 16.4992H13.748C13.0187 16.4992 12.3193 16.7889 11.8036 17.3046C11.2879 17.8203 10.9982 18.5198 10.9982 19.2491C10.9982 18.5198 10.7085 17.8203 10.1928 17.3046C9.67708 16.7889 8.97764 16.4992 8.24834 16.4992H2.74865Z" stroke="black" strokeWidth="1.83323" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <defs>
            <clipPath id="clip0_6205_6026">
              <rect width="21.9988" height="21.9988" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </span>
      Get Your Hard Copy Now
    </button>

    {/* eBook Button */}
    <button
      onClick={() => (window.location.href = `/books/rejvs/checkout?type=ebook&reference=${ref}`)}
      className="
        flex items-center cursor-pointer animate-bounce justify-center gap-2 
        rounded-lg bg-gradient-to-b from-[#D4AF37] via-[#F4E4B8] to-[#D4AF37] 
        hover:from-[#fff] hover:to-[#f2f2f2]
        px-4 sm:px-6 py-3 md:py-3 
        text-black font-medium 
        text-sm sm:text-base md:text-[18px] cursor-pointer
         transition-opacity
        w-full sm:w-auto min-w-[240px] max-w-[320px]
        animate-bounce
      "
    >
      <Download className="h-5 w-5 mr-2" />
      Get Your Digital Copy Now
    </button>
  </div>
       <style>
        {`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .marquee-track {
            display: flex;
            width: max-content;
            animation: marquee 35s linear infinite;
          }

          .marquee-container:hover .marquee-track {
            animation-play-state: paused;
          }
        `}
      </style>

     
    {/* FIRST SECTION */}
<section className="bg-[#050608] w-full bg-[radial-gradient(circle_at_top,#151515_0%,#050608_55%,#000000_100%)] text-slate-100">
  <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24 xl:py-16 text-center">
    {/* Pill */}
    <button className="mb-6 inline-flex items-center justify-center rounded-full border font-bold xl:py-6 xl:px-15 border-[#f4e4b8]/40 bg-black/60 px-6  py-2 text-[11px] xl:text-[14px]  sm:text-[16px] tracking-[0.15em] text-[#f4e4b8]">
      WHY THIS BOOK MATTERS?
    </button>

    {/* Title */}
    <h2
      className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight"
      style={{ fontFamily: "Cormorant Garamond" }}
    >
      Dubai is Booming But Those{" "}
      <span
        className="bg-clip-text text-transparent"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #D4AF37 0%, #F4E4B8 50%, #D4AF37 100%)",
        }}
      >
        Who Grow Fast...
      </span>
      <br />
      Don't Grow Alone
    </h2>

    <div className="mx-auto mt-4 h-px w-24 sm:w-32 lg:w-40 bg-gradient-to-r from-transparent via-[#D4AF37]" />

    {/* Subtitle */}
    <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#D1D5DC] px-2 sm:px-0">
      Real estate in Dubai has changed. Capital alone is not enough. Execution
      alone is not enough.
      <br className="hidden sm:inline" />
      <span className="text-[#F4E4B8]">
        {" "}
        The winners are those who collaborate.
      </span>
    </p>

    {/* Cards */}
    <div className="mt-10 sm:mt-12 grid gap-6 sm:grid-cols-2 lg:gap-8">
      {cards.map(({ icon: Icon, title, text }) => (
        <div
          key={title}
          className="relative w-full overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-gradient-to-b from-[#1b1b1b] via-[#111111] to-black px-6 sm:px-8 pb-8 pt-10 text-left shadow-[0_22px_45px_rgba(0,0,0,0.6)]"
        >
          {/* corner stroke image */}
          <img loading = "lazy"
            src={cornerStroke}
            alt=""
            className="pointer-events-none absolute right-0 top-0 w-20 h-20 sm:w-24 sm:h-24 object-contain"
          />

          {/* Icon circle */}
          <div className="relative mb-6 h-14 w-14 sm:h-16 sm:w-16 mx-auto">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(244,228,184,0.7),rgba(212,175,55,0.2))] blur-[1px]" />
            <div
              className="relative flex h-full w-full items-center justify-center rounded-full shadow-[0_0_15px_rgba(212,175,55,0.7)]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #D4AF37 0%, #F4E4B8 50%, #D4AF37 100%)",
              }}
            >
              <Icon size={26} className="text-[#111111]" />
            </div>
          </div>

          <h3 className="mb-3 text-center text-lg sm:text-xl font-semibold">
            {title}
          </h3>
          <p className="text-center text-sm sm:text-base leading-relaxed text-gray-200">
            {text}
          </p>
        </div>
      ))}
    </div>
  </div>

  {/* Framed content block */}
   {/* <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4 sm:p-6 lg:p-8"> */}
      <div className="w-full max-w-4xl   bg-[#D4AF3733] justify-center mx-auto bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-gray-700/50 shadow-2xl p-6 sm:p-8 lg:p-12 ">
        {/* Award Icon */}
          <div className="absolute top-0 left-0 w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20">
          <div className="absolute top-0 left-3 w-full h-0.5 bg-gradient-to-r from-[#D4AF37] to-transparent"></div>
          <div className="absolute top-3 left-0 w-0.5 h-15 bg-gradient-to-b from-[#D4AF37] to-transparent"></div>
          <div className="absolute top-0 left-0 w-3 h-3 sm:w-4 sm:h-4 border-t-2 border-l-2 border-[#D4AF37] rounded-tl-2xl sm:rounded-tl-3xl"></div>
        </div>
        
        {/* Bottom Right Corner Border */}
        <div className="absolute bottom-0 right-0 w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20">
          <div className="absolute bottom-0 right-3 w-full h-0.5 bg-gradient-to-l from-[#D4AF37] to-transparent"></div>
          <div className="absolute bottom-3 right-0 w-0.5 h-15 bg-gradient-to-t from-[#D4AF37] to-transparent"></div>
          <div className="absolute bottom-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-b-2 border-r-2 border-[#D4AF37] rounded-br-2xl sm:rounded-br-3xl"></div>
        </div>
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="bg-[#D4AF3733] p-3 sm:p-4 rounded-xl">
            <Award className="w-6 h-6 sm:w-8 sm:h-8 text-[#D4AF37]" strokeWidth={2} />
          </div>
        </div>

        {/* Main Heading */}
        <div className="text-center mb-6 sm:mb-8  lg:mb-10 space-y-3 sm:space-y-4">
          <h2 style={{ fontFamily: "Cormorant Garamond" }} className="text-white text-base sm:text-lg lg:text-xl leading-relaxed px-2 sm:px-4">
            This book reveals the complete A–Z system to structure, launch & scale with
            <br className="hidden sm:block" />
            less risk, more clarity, and higher returns.
          </h2>
          <h2 className="text-[#D4AF37] text-lg sm:text-xl lg:text-2xl font-light">
            Real Estate Joint Ventures in Dubai
          </h2>
                <div className="mx-auto mt-3 sm:mt-4 h-px w-24 sm:w-32 lg:w-40 bg-gradient-to-r from-transparent via-[#D4AF37]" />

        </div>
        

        {/* Subtitle */}
        <p className="text-gray-200 text-center text-sm xl:text-[16px] sm:text-base mb-6 sm:mb-8 lg:mb-10">
          This is the step-by-step guide you've been waiting for:
        </p>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 max-w-xl mx-auto">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="flex items-start sm:items-center gap-3 text-gray-300"
            >
              <div className="flex-shrink-0 mt-0.5 sm:mt-0">
                <div className="bg-yellow-600/20 p-1 rounded-full">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 11.9998C0 5.37249 5.37249 0 11.9998 0C18.6271 0 23.9996 5.37249 23.9996 11.9998C23.9996 18.6271 18.6271 23.9996 11.9998 23.9996C5.37249 23.9996 0 18.6271 0 11.9998Z" fill="url(#paint0_linear_6320_1932)"/>
<path d="M7.91797 12.5829L10.2506 14.9154L16.082 9.08398" stroke="black" stroke-width="1.74943" stroke-linecap="round" stroke-linejoin="round"/>
<defs>
<linearGradient id="paint0_linear_6320_1932" x1="0" y1="0" x2="23.9996" y2="23.9996" gradientUnits="userSpaceOnUse">
<stop stop-color="#D4AF37"/>
<stop offset="0.5" stop-color="#F4E4B8"/>
<stop offset="1" stop-color="#D4AF37"/>
</linearGradient>
</defs>
</svg>

                </div>
              </div>
              <span className="text-sm sm:text-base leading-relaxed">
                {benefit.text}
              </span>
            </div>
          ))}
        </div>
      {/* </div> */}
    </div>
  {/* Buttons row */}
  <div className="flex flex-col sm:flex-row gap-4 mt-8  sm:mt-10 lg:mt-14 justify-center items-center px-2 sm:px-4">
        <button
          onClick={() =>
            (window.location.href = `/books/rejvs/checkout?type=hardcopy&reference=${ref}`)
          }
          className="flex items-center animate-bounce hover:from-[#fff] hover:via-[#F4E4B8] hover:to-[#f2f2f2] cursor-pointer justify-center gap-2 rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] px-5 lg:px-6 py-2.5 sm:py-3 text-black font-medium text-sm sm:text-[16px] lg:text-[18px] hover:opacity-90 transition-opacity w-full sm:w-auto min-w-[200px] sm:min-w-[220px] max-w-[320px]"
        >
          <span>
            <svg
              width="18"
              height="18"
              className="sm:w-5 sm:h-5 lg:w-[22px] lg:h-[22px]"
              viewBox="0 0 22 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_6205_6026)">
                <path
                  d="M11 6.41797V19.2513"
                  stroke="black"
                  strokeWidth="1.83323"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.74865 16.4992C2.50554 16.4992 2.2724 16.4027 2.1005 16.2308C1.9286 16.0589 1.83203 15.8257 1.83203 15.5826V3.66662C1.83203 3.42351 1.9286 3.19037 2.1005 3.01847C2.2724 2.84657 2.50554 2.75 2.74865 2.75H7.33172C8.30413 2.75 9.23671 3.13629 9.9243 3.82388C10.6119 4.51148 10.9982 5.44405 10.9982 6.41646C10.9982 5.44405 11.3845 4.51148 12.0721 3.82388C12.7597 3.13629 13.6922 2.75 14.6646 2.75H19.2477C19.4908 2.75 19.724 2.84657 19.8959 3.01847C20.0678 3.19037 20.1643 3.42351 20.1643 3.66662V15.5826C20.1643 15.8257 20.0678 16.0589 19.8959 16.2308C19.724 16.4027 19.4908 16.4992 19.2477 16.4992H13.748C13.0187 16.4992 12.3193 16.7889 11.8036 17.3046C11.2879 17.8203 10.9982 18.5198 10.9982 19.2491C10.9982 18.5198 10.7085 17.8203 10.1928 17.3046C9.67708 16.7889 8.97764 16.4992 8.24834 16.4992H2.74865Z"
                  stroke="black"
                  strokeWidth="1.83323"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_6205_6026">
                  <rect width="21.9988" height="21.9988" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </span>
          Get Your Hard Copy Now
        </button>

        {/* eBook Button */}
        <button
          onClick={() =>
            (window.location.href = `/books/rejvs/checkout?type=ebook&reference=${ref}`)
          }
          className="flex items-center animate-bounce hover:from-[#fff] hover:via-[#F4E4B8] hover:to-[#f2f2f2] cursor-pointer justify-center gap-2 rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] px-5 lg:px-6 py-2.5 sm:py-3 text-black font-medium text-sm sm:text-[16px] lg:text-[18px] hover:opacity-90 transition-opacity w-full sm:w-auto min-w-[200px] sm:min-w-[220px] max-w-[320px]"
        >
          <Download className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-[#000]" />
          <span className="flex text-[#000]">Get Your Digital Copy Now</span>
        </button>
      </div>
</section>

{/* SECOND SECTION */}
<section className="bg-[#050608] xl:-mt-0 lg:-mt-10 bg-[radial-gradient(circle_at_top,#151515_0%,#050608_55%,#000_100%)] text-slate-100">
  {/* ^^^ NOTE: positive margin on mobile, slight overlap only on lg */}

  <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16 lg:py-20">
    {/* Pill */}
    <div className="mb-4 sm:mb-6 flex justify-center sm:-mt-15  md:-mt-9 lg:mt-0 ">
      <button className="rounded-full border w-full max-w-[250px] sm:max-w-[287px] h-[46px] sm:h-[52px] font-bold border-[#f4e4b8]/40 bg-black/70 px-4 sm:px-6 py-2 text-[10px]   xl:text-[14px] sm:text-[11px] tracking-[0.15em] text-[#f4e4b8]">
        COMPLETE JV ROADMAP
      </button>
    </div>

    {/* Heading */}
    <div className="text-center px-2 sm:px-4">
      <h2
        className="text-[22px] sm:text-[30px] lg:text-[45px] font-bold leading-tight text-white"
        style={{ fontFamily: "Cormorant Garamond" }}
      >
        What You&apos;ll Learn Inside
        <br />
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(180deg,#D4AF37 0%,#F4E4B8 50%,#D4AF37 100%)",
              letterSpacing: '1.2px'
          }}
        >
          Real Estate Joint Ventures Simplified Book
        </span>
      </h2>
      <div className="mx-auto mt-3 sm:mt-4 h-px w-24 sm:w-32 lg:w-40 bg-gradient-to-r from-transparent via-[#D4AF37]" />
      <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-[13px] sm:text-[14px] lg:text-[15px] leading-relaxed text-slate-300 px-4 sm:px-0">
        A comprehensive 4-part framework covering everything from understanding
        JVs to scaling your portfolio across Dubai and beyond.
      </p>
    </div>

    {/* Cards grid */}
    <div className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 max-w-4xl mx-auto">
      {modules.map(({ part, number, title, icon: Icon, points }) => (
        <div
          key={part}
          className="relative w-full overflow-hidden rounded-3xl border border-[#D4AF3733] bg-[#FFFFFF0D] px-5 sm:px-6 py-6 sm:py-7 shadow-[0_22px_45px_rgba(0,0,0,0.7)] backdrop-blur-sm"
        >
          {/* Big background number */}
          <div
            className="pointer-events-none absolute right-4 top-3 text-5xl sm:text-6xl lg:text-7xl font-bold text-[#d4af37]/10"
            style={{ fontFamily: "Times New Roman" }}
          >
            {number}
          </div>

          {/* Card content */}
          <div className="relative z-10">
            <div className="mb-4 sm:mb-5 flex items-center gap-3">
              {/* Icon in gold square */}
              <div
                className="flex h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 items-center justify-center rounded-xl shadow-[0_0_25px_rgba(212,175,55,0.5)]"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg,#D4AF37 0%,#F4E4B8 50%,#D4AF37 100%)",
                }}
              >
                <Icon
                  size={20}
                  className="sm:size-6 lg:size-8 text-[#111111]"
                />
              </div>

              <div className="flex-1">
                <p className="text-[11px] sm:text-[13px] lg:text-[14px] font-semibold text-[#f4e4b8]/80">
                  {part}
                </p>
                <h3 className="text-[18px] sm:text-[22px] lg:text-[24px] font-semibold text-white leading-snug">
                  {title}
                </h3>
              </div>
            </div>

            <div className="mx-auto mt-3 h-px w-28 sm:w-32 lg:w-40 bg-gradient-to-r from-transparent via-[#D4AF37]" />

            <ul className="mt-5 sm:mt-6 space-y-2 sm:space-y-2.5 text-[12px] sm:text-[13px] lg:text-[14px] leading-relaxed text-[#d0d4df]">
              {points.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-[9px] inline-block h-[5px] w-[5px] lg:h-[6px] lg:w-[6px] flex-shrink-0 rounded-full bg-[#d4af37]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>

    {/* Bottom text + buttons */}
    <div className="mt-8 sm:mt-10 text-center px-2 sm:px-4">
      <div className="bg-[#FFFFFF0D] w-full max-w-[520px] lg:max-w-[805px] justify-center items-center mx-auto border  border-[#D4AF3733] py-6 rounded-2xl px-4">
        <p className="text-[13px] sm:text-[15px] lg:text-[18px] text-[#D1D5DC]  mx-auto">
          Each section is packed with practical frameworks, templates and
          real-world examples.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-8 sm:mt-10 lg:mt-14 justify-center items-center px-2 sm:px-4">
        <button
          onClick={() =>
            (window.location.href = `/books/rejvs/checkout?type=hardcopy&reference=${ref}`)
          }
          className="flex items-center animate-bounce hover:from-[#fff] hover:via-[#F4E4B8] hover:to-[#f2f2f2] cursor-pointer justify-center gap-2 rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] px-5 lg:px-6 py-2.5 sm:py-3 text-black font-medium text-sm sm:text-[16px] lg:text-[18px] hover:opacity-90 transition-opacity w-full sm:w-auto min-w-[200px] sm:min-w-[220px] max-w-[320px]"
        >
          <span>
            <svg
              width="18"
              height="18"
              className="sm:w-5 sm:h-5 lg:w-[22px] lg:h-[22px]"
              viewBox="0 0 22 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_6205_6026)">
                <path
                  d="M11 6.41797V19.2513"
                  stroke="black"
                  strokeWidth="1.83323"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.74865 16.4992C2.50554 16.4992 2.2724 16.4027 2.1005 16.2308C1.9286 16.0589 1.83203 15.8257 1.83203 15.5826V3.66662C1.83203 3.42351 1.9286 3.19037 2.1005 3.01847C2.2724 2.84657 2.50554 2.75 2.74865 2.75H7.33172C8.30413 2.75 9.23671 3.13629 9.9243 3.82388C10.6119 4.51148 10.9982 5.44405 10.9982 6.41646C10.9982 5.44405 11.3845 4.51148 12.0721 3.82388C12.7597 3.13629 13.6922 2.75 14.6646 2.75H19.2477C19.4908 2.75 19.724 2.84657 19.8959 3.01847C20.0678 3.19037 20.1643 3.42351 20.1643 3.66662V15.5826C20.1643 15.8257 20.0678 16.0589 19.8959 16.2308C19.724 16.4027 19.4908 16.4992 19.2477 16.4992H13.748C13.0187 16.4992 12.3193 16.7889 11.8036 17.3046C11.2879 17.8203 10.9982 18.5198 10.9982 19.2491C10.9982 18.5198 10.7085 17.8203 10.1928 17.3046C9.67708 16.7889 8.97764 16.4992 8.24834 16.4992H2.74865Z"
                  stroke="black"
                  strokeWidth="1.83323"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_6205_6026">
                  <rect width="21.9988" height="21.9988" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </span>
          Get Your Hard Copy Now
        </button>

        {/* eBook Button */}
        <button
          onClick={() =>
            (window.location.href = `/books/rejvs/checkout?type=ebook&reference=${ref}`)
          }
          className="flex items-center animate-bounce hover:from-[#fff] hover:via-[#F4E4B8] hover:to-[#f2f2f2] cursor-pointer justify-center gap-2 rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] px-5 lg:px-6 py-2.5 sm:py-3 text-black font-medium text-sm sm:text-[16px] lg:text-[18px] hover:opacity-90 transition-opacity w-full sm:w-auto min-w-[200px] sm:min-w-[220px] max-w-[320px]"
        >
          <Download className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-[#000]" />
          <span className="flex text-[#000]">Get Your Digital Copy Now</span>
        </button>
      </div>
    </div>
  </div>
</section>


      <section id='reader-reviews' className="bg-[#f7f7f7] py-12 sm:py-16 lg:py-24 xl:py-12">
  <div className="mx-auto max-w-5xl px-4 sm:px-6">
    {/* Pill */}
    <div className="mb-4 sm:mb-6 flex justify-center">
      <button className="rounded-full text-[#000000] border w-[287px] h-[57px] items-center justify-center  bg-[#0000000D] px-4 sm:px-6 py-2 text-[14px] sm:text-[14px] tracking-[0.05em] ">
        PROVEN JOINT VENTURES FRAMEWORKS
      </button>
    </div>

    {/* Heading */}
    <div className="text-center px-2 sm:px-0">
      <h2 className="text-[28px] sm:text-[32px] lg:text-[45px] font-bold leading-tight text-[#151515]" style={{ fontFamily: 'Cormorant Garamond', letterSpacing: '0.6px' }} >
        What Readers Say About
        <br />
        <span
          className="text-[#D4AF37]"
          
        >
          Real Estate Joint Ventures Simplified Book?
        </span>
      </h2>
      <div className="mx-auto mt-3 sm:mt-4 h-[1px] w-32 sm:w-44 lg:w-54 bg-gradient-to-r from-transparent via-[#D4AF37] "></div>

      <p className="mx-auto mt-3 sm:mt-4 max-w-[710px] text-[14px] sm:text-[16px] lg:text-[18px] leading-relaxed text-slate-600 px-4 sm:px-0">
        Real investors share how this book helped them build smarter
        partnerships, reduce risk, and grow faster in Dubai's dynamic
        market.
      </p>
    </div>

    {/* Cards */}
    <div className="mt-8 sm:mt-10 lg:mt-12 grid gap-6 sm:gap-8 lg:gap-20 md:grid-cols-2 lg:grid-cols-3 -ml-0 lg:-ml-12 md:px-8">
      {testimonials.map((t) => (
        <div
          key={t.name}
          className="relative overflow-visible h-auto sm:h-[350px] lg:h-[378px] w-full max-w-[280px] sm:max-w-[300px] lg:w-[301px] text-justify rounded-3xl bg-white px-4 sm:px-5 lg:px-6 pb-6 sm:pb-7 lg:pb-8 pt-10 sm:pt-11 lg:pt-12 shadow-[0_18px_35px_rgba(15,23,42,0.08)] mx-auto lg:mx-0"
        >
          {/* Gradient badge */}
          <div
            className="absolute -top-5 sm:-top-6 left-4 sm:left-5 lg:left-6 flex h-2 w-2 sm:h-11 sm:w-11 lg:h-12 lg:w-12 items-center justify-center rounded-full border border-white shadow-[0_10px_25px_rgba(0,0,0,0.25)]"
            style={{
              backgroundImage: "linear-gradient(180deg, #D4AF37 0%, #E8D4A0 100%)",
            }}
          >
            {/* Only the LEFT quote SVG */}
            <svg width="8" height="8" className="sm:w-6 sm:h-6 lg:w-5 lg:h-5" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.3306 2.5C12.8886 2.5 12.4647 2.67558 12.1522 2.9881C11.8396 3.30063 11.6641 3.72451 11.6641 4.16649V9.16598C11.6641 9.60796 11.8396 10.0318 12.1522 10.3444C12.4647 10.6569 12.8886 10.8325 13.3306 10.8325C13.5515 10.8325 13.7635 10.9203 13.9198 11.0765C14.076 11.2328 14.1638 11.4447 14.1638 11.6657V12.499C14.1638 12.941 13.9882 13.3648 13.6757 13.6774C13.3632 13.9899 12.9393 14.1655 12.4973 14.1655C12.2763 14.1655 12.0644 14.2533 11.9081 14.4095C11.7519 14.5658 11.6641 14.7777 11.6641 14.9987V16.6652C11.6641 16.8862 11.7519 17.0981 11.9081 17.2544C12.0644 17.4107 12.2763 17.4985 12.4973 17.4985C13.8233 17.4985 15.0949 16.9717 16.0325 16.0341C16.9701 15.0966 17.4968 13.8249 17.4968 12.499V4.16649C17.4968 3.72451 17.3212 3.30063 17.0087 2.9881C16.6962 2.67558 16.2723 2.5 15.8303 2.5H13.3306Z" stroke="white" strokeWidth="1.66649" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4.16649 2.5C3.72451 2.5 3.30063 2.67558 2.9881 2.9881C2.67558 3.30063 2.5 3.72451 2.5 4.16649V9.16598C2.5 9.60796 2.67558 10.0318 2.9881 10.3444C3.30063 10.6569 3.72451 10.8325 4.16649 10.8325C4.38749 10.8325 4.59943 10.9203 4.75569 11.0765C4.91195 11.2328 4.99974 11.4447 4.99974 11.6657V12.499C4.99974 12.941 4.82417 13.3648 4.51164 13.6774C4.19911 13.9899 3.77523 14.1655 3.33325 14.1655C3.11226 14.1655 2.90032 14.2533 2.74405 14.4095C2.58779 14.5658 2.5 14.7777 2.5 14.9987V16.6652C2.5 16.8862 2.58779 17.0981 2.74405 17.2544C2.90032 17.4107 3.11226 17.4985 3.33325 17.4985C4.65919 17.4985 5.93083 16.9717 6.86842 16.0341C7.806 15.0966 8.33273 13.8249 8.33273 12.499V4.16649C8.33273 3.72451 8.15715 3.30063 7.84463 2.9881C7.5321 2.67558 7.10822 2.5 6.66624 2.5H4.16649Z" stroke="white" strokeWidth="1.66649" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Stars */}
          <div className="mb-2 sm:mb-3 flex items-center gap-1 text-[#d4af37]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                className="sm:size-6 lg:size-6 fill-[#d4af37] text-[#d4af37]"
              />
            ))}
          </div>

          {/* Quote */}
          <p className="mb-4 sm:mb-5 lg:mb-6 text-[14px] sm:text-[15px] lg:text-[18px] leading-relaxed text-slate-700" style={{ fontStyle: 'Italic' }}>
            {t.quote}
          </p>

          {/* Divider */}
          <div className="mb-3 sm:mb-4 h-px w-full sm:w-44 lg:w-66 bg-slate-200" />

          {/* Name + role */}
          <div>
            <p className="text-[14px] sm:text-[16px] lg:text-[18px] font-bold text-slate-900">{t.name}</p>
            <p className="text-[13px] sm:text-[15px] lg:text-[18px]  text-slate-500">{t.role}</p>
          </div>
        </div>
      ))}
    </div>

  </div>
  
  {/* Image Section */}
  <section className="w-full flex justify-center px-4 my-16 lg: mb-15 sm: mb-10">
      <div
        className="
          w-full max-w-6xl
          rounded-2xl
          bg-gradient-to-b from-[#0b0f1a] to-[#020617]
          shadow-[0_20px_60px_rgba(0,0,0,0.6)]
          px-6 py-14
          flex flex-col items-center text-center
        "
      >
        {/* Icon */}
        <div className="mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37]g flex items-center justify-center shadow-[0_0_25px_rgba(250,204,21,0.6)]">
            <ShieldCheck className='w-8 h-8'/>
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold text-white">
          Trusted by the{" "}
          <span className="text-[#D4AF37]">Industry Experts</span>
        </h2>

        {/* Subtitle */}
        <p className="mt-4 max-w-3xl text-gray-400 text-sm md:text-base leading-relaxed">
          Join hundreds of investors and real estate professionals who have successfully implemented the JV frameworks from this book.

        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          {["Developers", "UHNIs", "Family Offices", "Global Investors"].map(
            (item) => (
              <button
                key={item}
                className="
                  px-6 py-2
                  rounded-lg
                  border border-[#D4AF37]
                  text-[#D4AF37]
                  text-sm font-medium
                  bg-white
                  transition-all duration-300
                "
              >
                {item}
              </button>
            )
          )}
        </div>
      </div>
    </section>
  
  {/* Buttons */}
  <div className='flex flex-col sm:flex-row gap-4 mx-auto ml-5 sm:ml-0  justify-center px-4 sm:px-6'>
    <button
      onClick={() =>
        (window.location.href = `/books/rejvs/checkout?type=hardcopy&reference=${ref}`)
      }
      className="flex items-center animate-bounce border hover:from-[#fff] hover:via-[#F4E4B8] hover:to-[#f2f2f2] cursor-pointer justify-center gap-2 rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] px-4 sm:px-5 lg:px-6 py-2 sm:py-3 text-black font-medium text-[14px] sm:text-[16px] lg:text-[18px] hover:opacity-90 transition-opacity w-full sm:w-auto min-w-[200px] sm:min-w-[240px] max-w-[320px]"
    >
      <span>
        <svg width="18" height="18" className="sm:w-5 sm:h-5 lg:w-[22px] lg:h-[22px]" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_6205_6026)">
            <path d="M11 6.41797V19.2513" stroke="black" strokeWidth="1.83323" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2.74865 16.4992C2.50554 16.4992 2.2724 16.4027 2.1005 16.2308C1.9286 16.0589 1.83203 15.8257 1.83203 15.5826V3.66662C1.83203 3.42351 1.9286 3.19037 2.1005 3.01847C2.2724 2.84657 2.50554 2.75 2.74865 2.75H7.33172C8.30413 2.75 9.23671 3.13629 9.9243 3.82388C10.6119 4.51148 10.9982 5.44405 10.9982 6.41646C10.9982 5.44405 11.3845 4.51148 12.0721 3.82388C12.7597 3.13629 13.6922 2.75 14.6646 2.75H19.2477C19.4908 2.75 19.724 2.84657 19.8959 3.01847C20.0678 3.19037 20.1643 3.42351 20.1643 3.66662V15.5826C20.1643 15.8257 20.0678 16.0589 19.8959 16.2308C19.724 16.4027 19.4908 16.4992 19.2477 16.4992H13.748C13.0187 16.4992 12.3193 16.7889 11.8036 17.3046C11.2879 17.8203 10.9982 18.5198 10.9982 19.2491C10.9982 18.5198 10.7085 17.8203 10.1928 17.3046C9.67708 16.7889 8.97764 16.4992 8.24834 16.4992H2.74865Z" stroke="black" strokeWidth="1.83323" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <defs>
            <clipPath id="clip0_6205_6026">
              <rect width="21.9988" height="21.9988" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </span>
      Get Your Hard Copy Now
    </button>

    {/* eBook Button */}
    <button
      onClick={() =>
        (window.location.href = `/books/rejvs/checkout?type=ebook&reference=${ref}`)
      }
      className="flex items-center animate-bounce border hover:from-[#fff] hover:via-[#F4E4B8] hover:to-[#f2f2f2] cursor-pointer justify-center gap-2 rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] px-4 sm:px-5 lg:px-6 py-2 sm:py-3 text-black font-medium text-[14px] sm:text-[16px] lg:text-[18px] hover:opacity-90 transition-opacity w-full sm:w-auto min-w-[200px] sm:min-w-[240px] max-w-[320px]"
    >
      <Download className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-black" />
      <span className='flex text-black'>Get Your Digital Copy Now</span>
    </button>
  </div>
</section>
      <section className="bg-white py-10 md:py-24 -mt- xl:py-10 xl:mt-6">
        <div class="flex mx-auto align-middle -mt-5 items-center justify-center w-[287.6650085449219px] h-[57.70420837402344px] mb-25 rounded-full border md-text-[12px] bg-gray-50 px-4 py-1 text-[16px] font-semibold text-gray-700">
          PERFECT FOR
        </div>

        <div className="mx-auto max-w-[1080px] px-4 text-center">
          {/* Heading */}
          <h2 className="text-[#1b1b1b] font-bold leading-tight 
               text-[24px] 
               sm:text-[28px] 
               md:text-[32px] 
               lg:text-[36px] 
               xl:text-[40px] 
               mx-auto 
               text-center 
               mb-4 sm: -mt-20
               px-4 
               sm:px-0
               w-full
               max-w-[90%]
               sm:max-w-[85%]
               md:max-w-[80%]
               lg:max-w-[752px]" 
    style={{ fontFamily: 'Cormorant Garamond' }}>
  Who Is{" "}
  <span className="text-[#D4AF37]" style={{ fontFamily: 'Cormorant Garamond', letterSpacing: '0.9px' }}>
    Real Estate Joint Ventures Simplified Book
  </span>{" "}
  For?
</h2>

          {/* Subtitle */}
          <p className="mx-auto mb-14 max-w-[818px] h-[55px] text-[18px] leading-relaxed text-[#000]" style={{ fontFamily: 'Inter, sans-serif' }}>
            Real investors share how this book helped them build smarter partnerships, reduce risk, and grow faster in Dubai’s dynamic market.
          </p>

          {/* Book area */}
          <div className="relative mb-12 flex w-full justify-center">
            {/* glow background */}
            <div
              className="
      pointer-events-none
      absolute
      top-1/2 left-1/2
      h-[420px] w-[390px]
      -translate-x-1/2 -translate-y-1/2
      rounded-full
      blur-5xl
      z-0
    "

            />

            {/* book with shadow */}
            <div className="relative z-10 h-[400px] lg:h-[400px] md:mb-25 md:-mt-10 xl:mb-0 w-[409px] mt-10 mb-19 sm:mt-0 sm:mb-0 xl:w-[550px] xl:h-[400px] md:w-[300px] -mt-20 xl:-mt-5 xl:mb-19">

              <img loading = "lazy"
                src={bookImage}
                 style={{
          filter: 'drop-shadow(0 20px 80px rgba(212, 175, 55, 0.4)) '
        }}
                alt="Guerrilla Marketing in Real Estate book"
                className="relative h-full w-full  xl:w-[550px] object-contain sm:object-contain"
              />
            </div>
          </div>



          {/* 4 cards */}
          <div className="grid gap-6 text-left md:grid-cols-2 -mt-15 sm: -mt-30 xl:-mt-15" >
            <div className="rounded-xl bg-white p-6 pb-7 shadow-[0_10px_24px_rgba(15,23,42,0.08)] lg:w-[489px] pt-7">
              <svg width="74" height="74" viewBox="0 0 74 74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_dd_6320_2174)">
                  <path d="M5 17.4C5 8.34252 12.3425 1 21.4 1H52.5955C61.6529 1 68.9955 8.34253 68.9955 17.4V48.5955C68.9955 57.6529 61.6529 64.9955 52.5955 64.9955H21.4C12.3425 64.9955 5 57.6529 5 48.5955V17.4Z" fill="url(#paint0_linear_6320_2174)" shape-rendering="crispEdges" />
                  <path d="M41.6584 42.3272V23.6666C41.6584 23.0479 41.4127 22.4546 40.9752 22.0172C40.5378 21.5797 39.9445 21.334 39.3259 21.334H34.6607C34.0421 21.334 33.4488 21.5797 33.0113 22.0172C32.5739 22.4546 32.3281 23.0479 32.3281 23.6666V42.3272" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M46.3213 26H27.6607C26.3725 26 25.3281 27.0443 25.3281 28.3326V39.9955C25.3281 41.2837 26.3725 42.328 27.6607 42.328H46.3213C47.6096 42.328 48.6539 41.2837 48.6539 39.9955V28.3326C48.6539 27.0443 47.6096 26 46.3213 26Z" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <defs>
                  <filter id="filter0_dd_6320_2174" x="0" y="0" width="73.9961" height="73.9961" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="2" operator="erode" in="SourceAlpha" result="effect1_dropShadow_6320_2174" />
                    <feOffset dy="2" />
                    <feGaussianBlur stdDeviation="2" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6320_2174" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="1" operator="erode" in="SourceAlpha" result="effect2_dropShadow_6320_2174" />
                    <feOffset dy="4" />
                    <feGaussianBlur stdDeviation="3" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend mode="normal" in2="effect1_dropShadow_6320_2174" result="effect2_dropShadow_6320_2174" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_6320_2174" result="shape" />
                  </filter>
                  <linearGradient id="paint0_linear_6320_2174" x1="36.9977" y1="1" x2="36.9977" y2="64.9955" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#D4AF37" />
                    <stop offset="1" stop-color="#E8D4A0" />
                  </linearGradient>
                </defs>
              </svg>

              <h3 className="mb-2 text-[18px] ml-2 font-semibold text-[#000]">
                UHNIs
              </h3>
              <p className="text-[18px] ml-2 leading-relaxed text-[#4b5563]">
                Looking for safer & smarter real estate growth strategies.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 pb-7 shadow-[0_10px_24px_rgba(15,23,42,0.08)] lg:w-[489px]">
              <svg width="74" height="74" viewBox="0 0 74 74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_dd_6320_2190)">
                  <path d="M5 17.4C5 8.34252 12.3425 1 21.4 1H52.5955C61.6529 1 68.9955 8.34253 68.9955 17.4V48.5955C68.9955 57.6529 61.6529 64.9955 52.5955 64.9955H21.4C12.3425 64.9955 5 57.6529 5 48.5955V17.4Z" fill="url(#paint0_linear_6320_2190)" shape-rendering="crispEdges" />
                  <path d="M29.9922 44.6598V23.6666C29.9922 23.0479 30.2379 22.4546 30.6754 22.0172C31.1128 21.5797 31.7061 21.334 32.3248 21.334H41.6551C42.2737 21.334 42.867 21.5797 43.3045 22.0172C43.7419 22.4546 43.9876 23.0479 43.9876 23.6666V44.6598H29.9922Z" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M29.9933 32.998H27.6607C27.0421 32.998 26.4488 33.2438 26.0113 33.6812C25.5739 34.1187 25.3281 34.712 25.3281 35.3306V42.3284C25.3281 42.947 25.5739 43.5403 26.0113 43.9777C26.4488 44.4152 27.0421 44.6609 27.6607 44.6609H29.9933" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M43.9883 29.498H46.3209C46.9395 29.498 47.5328 29.7438 47.9702 30.1812C48.4077 30.6187 48.6534 31.212 48.6534 31.8306V42.3272C48.6534 42.9459 48.4077 43.5392 47.9702 43.9766C47.5328 44.414 46.9395 44.6598 46.3209 44.6598H43.9883" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M34.6602 26H39.3253" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M34.6602 30.6641H39.3253" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M34.6602 35.3301H39.3253" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M34.6602 39.9961H39.3253" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <defs>
                  <filter id="filter0_dd_6320_2190" x="0" y="0" width="73.9961" height="73.9961" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="2" operator="erode" in="SourceAlpha" result="effect1_dropShadow_6320_2190" />
                    <feOffset dy="2" />
                    <feGaussianBlur stdDeviation="2" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6320_2190" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="1" operator="erode" in="SourceAlpha" result="effect2_dropShadow_6320_2190" />
                    <feOffset dy="4" />
                    <feGaussianBlur stdDeviation="3" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend mode="normal" in2="effect1_dropShadow_6320_2190" result="effect2_dropShadow_6320_2190" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_6320_2190" result="shape" />
                  </filter>
                  <linearGradient id="paint0_linear_6320_2190" x1="36.9977" y1="1" x2="36.9977" y2="64.9955" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#D4AF37" />
                    <stop offset="1" stop-color="#E8D4A0" />
                  </linearGradient>
                </defs>
              </svg>

              <h3 className="mb-2 ml-2 text-[18px] font-semibold text-[#000]">
                Developers            </h3>
              <p className="text-[18px] ml-2 leading-relaxed text-[#4b5563]">
                Who want to access larger projects and expand their portfolio.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 pb-7 shadow-[0_10px_24px_rgba(15,23,42,0.08)] lg:w-[489px]">
              <svg width="74" height="74" viewBox="0 0 74 74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_dd_6320_2211)">
                  <path d="M5 17.4C5 8.34252 12.3425 1 21.4 1H52.5955C61.6529 1 68.9955 8.34253 68.9955 17.4V48.5955C68.9955 57.6529 61.6529 64.9955 52.5955 64.9955H21.4C12.3425 64.9955 5 57.6529 5 48.5955V17.4Z" fill="url(#paint0_linear_6320_2211)" shape-rendering="crispEdges" />
                  <path d="M41.6562 27.166H48.654V34.1637" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M48.6539 27.166L38.7404 37.0795L32.909 31.248L25.3281 38.8289" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <defs>
                  <filter id="filter0_dd_6320_2211" x="0" y="0" width="73.9961" height="73.9961" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="2" operator="erode" in="SourceAlpha" result="effect1_dropShadow_6320_2211" />
                    <feOffset dy="2" />
                    <feGaussianBlur stdDeviation="2" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6320_2211" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="1" operator="erode" in="SourceAlpha" result="effect2_dropShadow_6320_2211" />
                    <feOffset dy="4" />
                    <feGaussianBlur stdDeviation="3" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend mode="normal" in2="effect1_dropShadow_6320_2211" result="effect2_dropShadow_6320_2211" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_6320_2211" result="shape" />
                  </filter>
                  <linearGradient id="paint0_linear_6320_2211" x1="36.9977" y1="1" x2="36.9977" y2="64.9955" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#D4AF37" />
                    <stop offset="1" stop-color="#E8D4A0" />
                  </linearGradient>
                </defs>
              </svg>

              <h3 className="mb-2 text-[18px] font-semibold text-[#000]">
                New Investors
              </h3>
              <p className="text-[18px] leading-relaxed text-[#4b5563]">
                Entering Dubai's real estate market with confidence.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 pb-7 shadow-[0_10px_24px_rgba(15,23,42,0.08)] lg:w-[489px]">
              <svg width="74" height="74" viewBox="0 0 74 74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_dd_6320_2227)">
                  <path d="M5 17.4C5 8.34252 12.3425 1 21.4 1H52.5955C61.6529 1 68.9955 8.34253 68.9955 17.4V48.5955C68.9955 57.6529 61.6529 64.9955 52.5955 64.9955H21.4C12.3425 64.9955 5 57.6529 5 48.5955V17.4Z" fill="url(#paint0_linear_6320_2227)" shape-rendering="crispEdges" />
                  <path d="M41.6562 43.4938V41.1612C41.6562 39.924 41.1647 38.7374 40.2898 37.8625C39.4149 36.9876 38.2283 36.4961 36.991 36.4961H29.9933C28.756 36.4961 27.5694 36.9876 26.6945 37.8625C25.8196 38.7374 25.3281 39.924 25.3281 41.1612V43.4938" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M41.6562 22.6504C42.6566 22.9097 43.5426 23.4939 44.1751 24.3113C44.8075 25.1286 45.1507 26.1328 45.1507 27.1663C45.1507 28.1997 44.8075 29.2039 44.1751 30.0213C43.5426 30.8386 42.6566 31.4228 41.6562 31.6821" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M48.6551 43.4946V41.162C48.6543 40.1283 48.3103 39.1242 47.677 38.3073C47.0437 37.4903 46.1571 36.9068 45.1562 36.6484" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M33.4933 31.8303C36.0698 31.8303 38.1584 29.7416 38.1584 27.1652C38.1584 24.5887 36.0698 22.5 33.4933 22.5C30.9168 22.5 28.8281 24.5887 28.8281 27.1652C28.8281 29.7416 30.9168 31.8303 33.4933 31.8303Z" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <defs>
                  <filter id="filter0_dd_6320_2227" x="0" y="0" width="73.9961" height="73.9961" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="2" operator="erode" in="SourceAlpha" result="effect1_dropShadow_6320_2227" />
                    <feOffset dy="2" />
                    <feGaussianBlur stdDeviation="2" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6320_2227" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="1" operator="erode" in="SourceAlpha" result="effect2_dropShadow_6320_2227" />
                    <feOffset dy="4" />
                    <feGaussianBlur stdDeviation="3" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend mode="normal" in2="effect1_dropShadow_6320_2227" result="effect2_dropShadow_6320_2227" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_6320_2227" result="shape" />
                  </filter>
                  <linearGradient id="paint0_linear_6320_2227" x1="36.9977" y1="1" x2="36.9977" y2="64.9955" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#D4AF37" />
                    <stop offset="1" stop-color="#E8D4A0" />
                  </linearGradient>
                </defs>
              </svg>

              <h3 className="mb-2 text-[18px] font-semibold text-[#000]">
                Family Offices
              </h3>
              <p className="text-[18px] leading-relaxed text-[#4b5563]">
                Exploring collaborative investments and strategic partnerships.
              </p>
            </div>
          </div>
          <div className='flex flex-col sm:flex-row gap-4 mt-25 xl:mt-12 xl:mb-5 ml-5 sm:ml-0 justify-center'>
            <button
              onClick={() =>
                (window.location.href = `/books/rejvs/checkout?type=hardcopy&reference=${ref}`)
              }
              className="flex items-center animate-bounce cursor-pointer justify-center gap-2 rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] px-6 py-3 text-black font-medium text-[18px] hover:bg-[#5a4311] 
               max-[768px]:w-[90%] max-[768px]:py-4 text-black hover:from-[#fff] hover:via-[#F4E4B8] hover:to-[#f2f2f2] border"
            >
              <span><svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_6205_6026)">
                  <path d="M11 6.41797V19.2513" stroke="black" stroke-width="1.83323" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M2.74865 16.4992C2.50554 16.4992 2.2724 16.4027 2.1005 16.2308C1.9286 16.0589 1.83203 15.8257 1.83203 15.5826V3.66662C1.83203 3.42351 1.9286 3.19037 2.1005 3.01847C2.2724 2.84657 2.50554 2.75 2.74865 2.75H7.33172C8.30413 2.75 9.23671 3.13629 9.9243 3.82388C10.6119 4.51148 10.9982 5.44405 10.9982 6.41646C10.9982 5.44405 11.3845 4.51148 12.0721 3.82388C12.7597 3.13629 13.6922 2.75 14.6646 2.75H19.2477C19.4908 2.75 19.724 2.84657 19.8959 3.01847C20.0678 3.19037 20.1643 3.42351 20.1643 3.66662V15.5826C20.1643 15.8257 20.0678 16.0589 19.8959 16.2308C19.724 16.4027 19.4908 16.4992 19.2477 16.4992H13.748C13.0187 16.4992 12.3193 16.7889 11.8036 17.3046C11.2879 17.8203 10.9982 18.5198 10.9982 19.2491C10.9982 18.5198 10.7085 17.8203 10.1928 17.3046C9.67708 16.7889 8.97764 16.4992 8.24834 16.4992H2.74865Z" stroke="black" stroke-width="1.83323" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <defs>
                  <clipPath id="clip0_6205_6026">
                    <rect width="21.9988" height="21.9988" fill="white" />
                  </clipPath>
                </defs>
              </svg>

              </span> Get Your Hard Copy Now
            </button>

            {/* eBook Button */}
            <button
              onClick={() =>
                (window.location.href = `/books/rejvs/checkout?type=ebook&reference=${ref}`)
              }
               className="flex items-center animate-bounce cursor-pointer justify-center gap-2 rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] px-6 py-3 text-black font-medium text-[18px] hover:bg-[#5a4311] 
               max-[768px]:w-[90%] max-[768px]:py-4 text-black hover:from-[#fff] hover:via-[#F4E4B8] hover:to-[#f2f2f2] border"
            >
              {/* <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
      <path fill="currentColor" fillRule="evenodd" d="M7.238 3.044C5.652 2.182 3.75 3.32 3.75 5.033v13.934c0 1.714 1.902 2.851 3.488 1.989l12.812-6.967c1.6-.87 1.6-3.108 0-3.977zM2.25 5.033c0-2.905 3.167-4.687 5.705-3.306l12.812 6.967c2.644 1.438 2.644 5.174 0 6.612L7.955 22.273c-2.538 1.38-5.705-.4-5.705-3.306z" />
    </svg> */}
              <span className='flex text-black'><Download className='mr-2 text-black' />Get Your Digital Copy Now</span>

            </button>
          </div>
        </div>
      </section>
      <section className="bg-black py-20 md:py-24 xl:py-16 xl:-mt-5">
        <div className="flex mx-auto items-center justify-center w-[287.6650085449219px] h-[57.70420837402344px] mb-15 rounded-full justify-center-safe  bg-[#8a8d8d05] text-[#D4AF37] border-[#D4AF37] border-1 px-4 py-1 text-[15px] font-semibold">
TRUST & CREDIBILITY FOCUS     </div>

        <div className="mx-auto max-w-[1080px] px-4 sm:px-6 text-center">
  {/* Heading */}
  <h2 className="mb-4 sm:mb-6 text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] font-bold leading-tight sm:leading-snug text-[#fff] w-full max-w-[90%] sm:max-w-[85%] md:max-w-[782px] mx-auto" 
      style={{ fontFamily: 'Cormorant Garamond' }}>
    What Makes The{" "}
    <span className="text-[#D4AF37]" style={{ fontFamily: 'Cormorant Garamond', letterSpacing: '1.1px' }}>
      Real Estate Joint Ventures Simplified Book
    </span>{" "}
          </h2>

          {/* Subtitle */}
          <div className="mx-auto mt-4 h-[1px] w-54 bg-gradient-to-r from-transparent via-[#D4AF37] "></div>
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-300">
              A practical, real-world playbook crafted from decades of experience — not theory, but proven Joint Venture strategies that actually work.
            </p>

          {/* Book area */}
          <div className="relative mb-12 flex w-full justify-center">
            {/* glow background */}
            <div
              className="
      pointer-events-none
      absolute
      top-1/2 left-1/2
      h-[420px] w-[390px]
      -translate-x-1/2 -translate-y-1/2
      rounded-full
      blur-5xl
      z-0
    "

            />

            {/* book with shadow */}
            
          </div>



          {/* 6 cards */}
          <div className="grid gap-6 mt-5 text-left md:grid-cols-2 -mt-15 bg-[#FFFFFF0D] text-center align-center justify-center" >
            <div className="rounded-xl bg-[#FFFFFF0D] p-6 pb-7 shadow-[0_10px_24px_rgba(15,23,42,0.08)] 
lg:w-[470px] xl:w-[511px] pt-7 text-center flex flex-col items-center justify-center">
              <svg className='flex flex-row items-center justify-center' width="104" height="106" viewBox="0 0 104 106" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_dd_6320_2346)">
<path d="M44.6281 7.07107C48.5334 3.16583 54.865 3.16583 58.7703 7.07107L88.4688 36.7696C92.374 40.6748 92.374 47.0064 88.4688 50.9117L58.7703 80.6102C54.865 84.5154 48.5334 84.5154 44.6282 80.6102L14.9297 50.9117C11.0244 47.0064 11.0244 40.6748 14.9297 36.7696L44.6281 7.07107Z" fill="url(#paint0_linear_6320_2346)" shape-rendering="crispEdges"/>
<path d="M56.4883 37.543H63.9883V45.043" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M63.9883 37.543L53.3633 48.168L47.1133 41.918L38.9883 50.043" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<filter id="filter0_dd_6320_2346" x="-4.14062" y="-2" width="111.68" height="111.682" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect1_dropShadow_6320_2346"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="3"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.831372 0 0 0 0 0.686275 0 0 0 0 0.21569 0 0 0 0.3 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6320_2346"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="3" operator="erode" in="SourceAlpha" result="effect2_dropShadow_6320_2346"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="7.5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.831372 0 0 0 0 0.686275 0 0 0 0 0.21569 0 0 0 0.3 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_6320_2346" result="effect2_dropShadow_6320_2346"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_6320_2346" result="shape"/>
</filter>
<linearGradient id="paint0_linear_6320_2346" x1="51.6992" y1="0" x2="51.6992" y2="87.6812" gradientUnits="userSpaceOnUse">
<stop stop-color="#D4AF37"/>
<stop offset="0.5" stop-color="#F4E4B8"/>
<stop offset="1" stop-color="#D4AF37"/>
</linearGradient>
</defs>
</svg>


              <h3 className="mb-2 text-[18px] ml-2 font-semibold text-[#fff]">
                Higher Returns, Lower Risks
              </h3>
              <p className="text-[18px] ml-2 leading-relaxed text-[#c0c2c5] w-[353px]">
JV strategies that maximise profit while minimising exposure.              </p>
            </div>

           <div className="rounded-xl bg-[#FFFFFF0D] p-6 pb-7 shadow-[0_10px_24px_rgba(15,23,42,0.08)] 
lg:w-[470px] xl:w-[511px] pt-7 text-center flex flex-col items-center justify-center">
              <svg width="104" height="106" viewBox="0 0 104 106" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_dd_6320_2359)">
<path d="M44.6281 7.07107C48.5334 3.16583 54.865 3.16583 58.7703 7.07107L88.4688 36.7696C92.374 40.6748 92.374 47.0064 88.4688 50.9117L58.7703 80.6102C54.865 84.5154 48.5334 84.5154 44.6281 80.6102L14.9297 50.9117C11.0244 47.0065 11.0244 40.6748 14.9297 36.7696L44.6281 7.07107Z" fill="url(#paint0_linear_6320_2359)" shape-rendering="crispEdges"/>
<path d="M54.9453 33.0195H44.8203C44.2236 33.0195 43.6513 33.2566 43.2293 33.6785C42.8074 34.1005 42.5703 34.6728 42.5703 35.2695V53.2695C42.5703 53.8663 42.8074 54.4386 43.2293 54.8605C43.6513 55.2825 44.2236 55.5195 44.8203 55.5195H58.3203C58.9171 55.5195 59.4893 55.2825 59.9113 54.8605C60.3333 54.4386 60.5703 53.8663 60.5703 53.2695V38.6445L54.9453 33.0195Z" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M53.8203 33.0195V37.5195C53.8203 38.1163 54.0574 38.6886 54.4793 39.1105C54.9013 39.5325 55.4736 39.7695 56.0703 39.7695H60.5703" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M49.3203 40.8945H47.0703" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M56.0703 45.3945H47.0703" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M56.0703 49.8945H47.0703" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<filter id="filter0_dd_6320_2359" x="-4.14062" y="-2" width="111.68" height="111.682" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect1_dropShadow_6320_2359"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="3"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.831372 0 0 0 0 0.686275 0 0 0 0 0.21569 0 0 0 0.3 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6320_2359"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="3" operator="erode" in="SourceAlpha" result="effect2_dropShadow_6320_2359"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="7.5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.831372 0 0 0 0 0.686275 0 0 0 0 0.21569 0 0 0 0.3 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_6320_2359" result="effect2_dropShadow_6320_2359"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_6320_2359" result="shape"/>
</filter>
<linearGradient id="paint0_linear_6320_2359" x1="51.6992" y1="0" x2="51.6992" y2="87.6812" gradientUnits="userSpaceOnUse">
<stop stop-color="#D4AF37"/>
<stop offset="0.5" stop-color="#F4E4B8"/>
<stop offset="1" stop-color="#D4AF37"/>
</linearGradient>
</defs>
</svg>


              <h3 className="mb-2 ml-2 text-[18px] font-semibold text-[#fff]">
                Real Dubai Case Studies            </h3>
              <p className="text-[18px] ml-2 leading-relaxed text-[#c0c2c5] w-[353px]">
                Learn from actual Palm Jumeirah and Downtown partnerships.
              </p>
            </div>

            <div className="rounded-xl bg-[#FFFFFF0D] p-6 pb-7 shadow-[0_10px_24px_rgba(15,23,42,0.08)] 
lg:w-[470px] xl:w-[511px] pt-7 text-center flex flex-col items-center justify-center">
              <svg width="104" height="106" viewBox="0 0 104 106" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_dd_6320_2375)">
<path d="M44.6281 7.07107C48.5334 3.16583 54.865 3.16583 58.7703 7.07107L88.4688 36.7696C92.374 40.6748 92.374 47.0064 88.4688 50.9117L58.7703 80.6102C54.865 84.5154 48.5334 84.5154 44.6281 80.6102L14.9297 50.9117C11.0244 47.0065 11.0244 40.6748 14.9297 36.7696L44.6281 7.07107Z" fill="url(#paint0_linear_6320_2375)" shape-rendering="crispEdges"/>
<path d="M60.8229 44.744C60.8229 50.5774 56.7396 53.494 51.8863 55.1857C51.6321 55.2718 51.356 55.2677 51.1046 55.174C46.2396 53.494 42.1562 50.5774 42.1562 44.744V36.5773C42.1562 36.2679 42.2792 35.9712 42.498 35.7524C42.7168 35.5336 43.0135 35.4107 43.3229 35.4107C45.6563 35.4107 48.5729 34.0107 50.6029 32.2373C50.8501 32.0262 51.1645 31.9102 51.4896 31.9102C51.8147 31.9102 52.1291 32.0262 52.3763 32.2373C54.4179 34.0223 57.3229 35.4107 59.6563 35.4107C59.9657 35.4107 60.2624 35.5336 60.4812 35.7524C60.7 35.9712 60.8229 36.2679 60.8229 36.5773V44.744Z" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<filter id="filter0_dd_6320_2375" x="-4.14062" y="-2" width="111.68" height="111.682" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect1_dropShadow_6320_2375"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="3"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.831372 0 0 0 0 0.686275 0 0 0 0 0.21569 0 0 0 0.3 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6320_2375"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="3" operator="erode" in="SourceAlpha" result="effect2_dropShadow_6320_2375"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="7.5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.831372 0 0 0 0 0.686275 0 0 0 0 0.21569 0 0 0 0.3 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_6320_2375" result="effect2_dropShadow_6320_2375"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_6320_2375" result="shape"/>
</filter>
<linearGradient id="paint0_linear_6320_2375" x1="51.6992" y1="0" x2="51.6992" y2="87.6812" gradientUnits="userSpaceOnUse">
<stop stop-color="#D4AF37"/>
<stop offset="0.5" stop-color="#F4E4B8"/>
<stop offset="1" stop-color="#D4AF37"/>
</linearGradient>
</defs>
</svg>


              <h3 className="mb-2 text-[18px] font-semibold text-[#fff]">
                Legal & Regulatory Clarity
              </h3>
              <p className="text-[18px] leading-relaxed text-[#c0c2c5] w-[353px]">
               Navigate DLD & RERA requirements with confidence.
              </p>
            </div>

           <div className="rounded-xl bg-[#FFFFFF0D] p-6 pb-7 shadow-[0_10px_24px_rgba(15,23,42,0.08)] 
lg:w-[470px] xl:w-[511px] pt-7 text-center flex flex-col items-center justify-center">
             <svg width="104" height="106" viewBox="0 0 104 106" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_dd_6320_2387)">
<path d="M44.6281 7.07107C48.5334 3.16583 54.865 3.16583 58.7703 7.07107L88.4688 36.7696C92.374 40.6748 92.374 47.0064 88.4688 50.9117L58.7703 80.6102C54.865 84.5154 48.5334 84.5154 44.6281 80.6102L14.9297 50.9117C11.0244 47.0065 11.0244 40.6748 14.9297 36.7696L44.6281 7.07107Z" fill="url(#paint0_linear_6320_2387)" shape-rendering="crispEdges"/>
<path d="M63.0047 41.2455C63.5375 43.8604 63.1578 46.5788 61.9288 48.9476C60.6999 51.3164 58.6961 53.1922 56.2515 54.2624C53.8068 55.3325 51.0693 55.5323 48.4952 54.8283C45.9212 54.1243 43.6662 52.5591 42.1065 50.3938C40.5468 48.2285 39.7765 45.594 39.9241 42.9295C40.0718 40.265 41.1284 37.7316 42.9178 35.7519C44.7072 33.7721 47.1212 32.4657 49.7573 32.0504C52.3933 31.6351 55.0921 32.136 57.4035 33.4697" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M48.0703 42.4108L51.5703 45.9108L63.237 34.2441" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<filter id="filter0_dd_6320_2387" x="-4.14062" y="-2" width="111.68" height="111.682" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect1_dropShadow_6320_2387"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="3"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.831372 0 0 0 0 0.686275 0 0 0 0 0.21569 0 0 0 0.3 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6320_2387"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="3" operator="erode" in="SourceAlpha" result="effect2_dropShadow_6320_2387"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="7.5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.831372 0 0 0 0 0.686275 0 0 0 0 0.21569 0 0 0 0.3 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_6320_2387" result="effect2_dropShadow_6320_2387"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_6320_2387" result="shape"/>
</filter>
<linearGradient id="paint0_linear_6320_2387" x1="51.6992" y1="0" x2="51.6992" y2="87.6812" gradientUnits="userSpaceOnUse">
<stop stop-color="#D4AF37"/>
<stop offset="0.5" stop-color="#F4E4B8"/>
<stop offset="1" stop-color="#D4AF37"/>
</linearGradient>
</defs>
</svg>


              <h3 className="mb-2 text-[18px] font-semibold text-[#fff]">
                Ready-to-Use Templates
              </h3>
              <p className="text-[18px] leading-relaxed text-[#c0c2c5] w-[353px]">
                Frameworks, checklists, and agreement components included.
              </p>
            </div>
            <div className="rounded-xl bg-[#FFFFFF0D] p-6 pb-7 shadow-[0_10px_24px_rgba(15,23,42,0.08)] 
lg:w-[470px] xl:w-[511px] pt-7 text-center flex flex-col items-center justify-center">
              <svg width="104" height="106" viewBox="0 0 104 106" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_dd_6320_2400)">
<path d="M44.6281 7.07107C48.5334 3.16583 54.865 3.16583 58.7703 7.07107L88.4688 36.7696C92.374 40.6748 92.374 47.0064 88.4688 50.9117L58.7703 80.6102C54.865 84.5154 48.5334 84.5154 44.6281 80.6102L14.9297 50.9117C11.0244 47.0065 11.0244 40.6748 14.9297 36.7696L44.6281 7.07107Z" fill="url(#paint0_linear_6320_2400)" shape-rendering="crispEdges"/>
<path d="M60.8229 41.554C60.8229 47.3792 54.3608 53.4459 52.1908 55.3195C51.9886 55.4716 51.7425 55.5538 51.4896 55.5538C51.2367 55.5538 50.9906 55.4716 50.7884 55.3195C48.6184 53.4459 42.1562 47.3792 42.1562 41.554C42.1562 39.0787 43.1396 36.7047 44.8899 34.9544C46.6403 33.204 49.0142 32.2207 51.4896 32.2207C53.9649 32.2207 56.3389 33.204 58.0893 34.9544C59.8396 36.7047 60.8229 39.0787 60.8229 41.554Z" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M51.4883 45.0527C53.4213 45.0527 54.9883 43.4857 54.9883 41.5527C54.9883 39.6197 53.4213 38.0527 51.4883 38.0527C49.5553 38.0527 47.9883 39.6197 47.9883 41.5527C47.9883 43.4857 49.5553 45.0527 51.4883 45.0527Z" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<filter id="filter0_dd_6320_2400" x="-4.14062" y="-2" width="111.68" height="111.682" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect1_dropShadow_6320_2400"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="3"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.831372 0 0 0 0 0.686275 0 0 0 0 0.21569 0 0 0 0.3 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6320_2400"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="3" operator="erode" in="SourceAlpha" result="effect2_dropShadow_6320_2400"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="7.5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.831372 0 0 0 0 0.686275 0 0 0 0 0.21569 0 0 0 0.3 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_6320_2400" result="effect2_dropShadow_6320_2400"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_6320_2400" result="shape"/>
</filter>
<linearGradient id="paint0_linear_6320_2400" x1="51.6992" y1="0" x2="51.6992" y2="87.6812" gradientUnits="userSpaceOnUse">
<stop stop-color="#D4AF37"/>
<stop offset="0.5" stop-color="#F4E4B8"/>
<stop offset="1" stop-color="#D4AF37"/>
</linearGradient>
</defs>
</svg>


              <h3 className="mb-2 text-[18px] ml-2 font-semibold text-[#fff]">
Dubai-Specific Strategies              </h3>
              <p className="text-[18px] ml-2 leading-relaxed text-[#c0c2c5] w-[353px]">
                Insights tailored for UAE's unique real estate market.
              </p>
            </div>
            <div className="rounded-xl bg-[#FFFFFF0D] p-6 pb-7 shadow-[0_10px_24px_rgba(15,23,42,0.08)] 
lg:w-[470px] xl:w-[511px] pt-7 text-center flex flex-col items-center justify-center">
              <svg width="104" height="106" viewBox="0 0 104 106" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_dd_6320_2413)">
<path d="M44.6281 7.07107C48.5334 3.16583 54.865 3.16583 58.7703 7.07107L88.4688 36.7696C92.374 40.6748 92.374 47.0064 88.4688 50.9117L58.7703 80.6102C54.865 84.5154 48.5334 84.5154 44.6281 80.6102L14.9297 50.9117C11.0244 47.0065 11.0244 40.6748 14.9297 36.7696L44.6281 7.07107Z" fill="url(#paint0_linear_6320_2413)" shape-rendering="crispEdges"/>
<path d="M43.0702 46.0459C42.8574 46.0466 42.6486 45.9869 42.4683 45.8738C42.288 45.7606 42.1435 45.5986 42.0516 45.4065C41.9597 45.2145 41.9242 45.0003 41.9492 44.7889C41.9742 44.5775 42.0586 44.3775 42.1927 44.2122L53.3302 32.7371C53.4138 32.6407 53.5276 32.5755 53.6531 32.5523C53.7786 32.5291 53.9082 32.5493 54.0207 32.6095C54.1332 32.6696 54.2219 32.7663 54.2722 32.8835C54.3226 33.0008 54.3316 33.1316 54.2977 33.2546L52.1377 40.0271C52.0741 40.1976 52.0527 40.381 52.0754 40.5615C52.0982 40.7421 52.1644 40.9144 52.2683 41.0638C52.3723 41.2131 52.511 41.335 52.6724 41.419C52.8339 41.5029 53.0133 41.5465 53.1952 41.5459H61.0702C61.2831 41.5452 61.4919 41.6049 61.6722 41.718C61.8525 41.8312 61.997 41.9933 62.0889 42.1853C62.1808 42.3773 62.2163 42.5915 62.1913 42.8029C62.1663 43.0143 62.0819 43.2143 61.9478 43.3797L50.8102 54.8547C50.7267 54.9511 50.6129 55.0162 50.4874 55.0395C50.3619 55.0627 50.2323 55.0425 50.1198 54.9823C50.0073 54.9222 49.9186 54.8255 49.8682 54.7083C49.8179 54.591 49.8089 54.4602 49.8427 54.3372L52.0027 47.5647C52.0664 47.3942 52.0878 47.2108 52.0651 47.0303C52.0423 46.8497 51.9761 46.6774 51.8721 46.528C51.7682 46.3787 51.6295 46.2568 51.4681 46.1728C51.3066 46.0889 51.1272 46.0453 50.9452 46.0459H43.0702Z" stroke="black" stroke-width="2.49996" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<filter id="filter0_dd_6320_2413" x="-4.14062" y="-2" width="111.68" height="111.682" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect1_dropShadow_6320_2413"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="3"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.831372 0 0 0 0 0.686275 0 0 0 0 0.21569 0 0 0 0.3 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6320_2413"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="3" operator="erode" in="SourceAlpha" result="effect2_dropShadow_6320_2413"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="7.5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.831372 0 0 0 0 0.686275 0 0 0 0 0.21569 0 0 0 0.3 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_6320_2413" result="effect2_dropShadow_6320_2413"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_6320_2413" result="shape"/>
</filter>
<linearGradient id="paint0_linear_6320_2413" x1="51.6992" y1="0" x2="51.6992" y2="87.6812" gradientUnits="userSpaceOnUse">
<stop stop-color="#D4AF37"/>
<stop offset="0.5" stop-color="#F4E4B8"/>
<stop offset="1" stop-color="#D4AF37"/>
</linearGradient>
</defs>
</svg>


              <h3 className="mb-2 text-[18px] ml-2 font-semibold text-[#fff] w-[353px]" >
                Immediate Implementation
              </h3>
              <p className="text-[18px] ml-2 leading-relaxed text-[#c0c2c5] w-[353px]">
                Step-by-step action plans you can apply today.
              </p>
            </div>
          </div>
          <div className='flex flex-col sm:flex-row gap-4 mt-20 ml-5 sm:ml-0 justify-center'>
            <button
              onClick={() =>
                (window.location.href = `/books/rejvs/checkout?type=hardcopy&reference=${ref}`)
              }
              className="flex items-center animate-bounce cursor-pointer justify-center gap-2 hover:from-[#fff] hover:via-[#F4E4B8] hover:to-[#f2f2f2] rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] px-6 py-3 text-black font-medium text-[18px] hover:bg-[#5a4311] 
               max-[768px]:w-[90%] max-[768px]:py-4 text-black "
            >
              <span><svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_6205_6026)">
                  <path d="M11 6.41797V19.2513" stroke="black" stroke-width="1.83323" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M2.74865 16.4992C2.50554 16.4992 2.2724 16.4027 2.1005 16.2308C1.9286 16.0589 1.83203 15.8257 1.83203 15.5826V3.66662C1.83203 3.42351 1.9286 3.19037 2.1005 3.01847C2.2724 2.84657 2.50554 2.75 2.74865 2.75H7.33172C8.30413 2.75 9.23671 3.13629 9.9243 3.82388C10.6119 4.51148 10.9982 5.44405 10.9982 6.41646C10.9982 5.44405 11.3845 4.51148 12.0721 3.82388C12.7597 3.13629 13.6922 2.75 14.6646 2.75H19.2477C19.4908 2.75 19.724 2.84657 19.8959 3.01847C20.0678 3.19037 20.1643 3.42351 20.1643 3.66662V15.5826C20.1643 15.8257 20.0678 16.0589 19.8959 16.2308C19.724 16.4027 19.4908 16.4992 19.2477 16.4992H13.748C13.0187 16.4992 12.3193 16.7889 11.8036 17.3046C11.2879 17.8203 10.9982 18.5198 10.9982 19.2491C10.9982 18.5198 10.7085 17.8203 10.1928 17.3046C9.67708 16.7889 8.97764 16.4992 8.24834 16.4992H2.74865Z" stroke="black" stroke-width="1.83323" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <defs>
                  <clipPath id="clip0_6205_6026">
                    <rect width="21.9988" height="21.9988" fill="white" />
                  </clipPath>
                </defs>
              </svg>

              </span> Get Your Hard Copy Now
            </button>

            {/* eBook Button */}
            <button
              onClick={() =>
                (window.location.href = `/books/rejvs/checkout?type=ebook&reference=${ref}`)
              }
             className="flex items-center animate-bounce cursor-pointer justify-center gap-2 hover:from-[#fff] hover:via-[#F4E4B8] hover:to-[#f2f2f2] rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] px-6 py-3 text-black font-medium text-[18px] hover:bg-[#5a4311] 
               max-[768px]:w-[90%] max-[768px]:py-4 text-black "
            >
              {/* <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
      <path fill="currentColor" fillRule="evenodd" d="M7.238 3.044C5.652 2.182 3.75 3.32 3.75 5.033v13.934c0 1.714 1.902 2.851 3.488 1.989l12.812-6.967c1.6-.87 1.6-3.108 0-3.977zM2.25 5.033c0-2.905 3.167-4.687 5.705-3.306l12.812 6.967c2.644 1.438 2.644 5.174 0 6.612L7.955 22.273c-2.538 1.38-5.705-.4-5.705-3.306z" />
    </svg> */}
              <span className='flex text-black'><Download className='mr-2 text-black' />Get Your Digital Copy Now</span>

            </button>
          </div>
        </div>
      </section>

      <div className="relative max-w-4xl mx-auto px-4">
        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Heading */}
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center mt-5 xl:mt-9  items-center  w-[287.6650085449219px] h-[57.70420837402344px] mx-auto rounded-full border bg-gray-50 px-4 py-1 text-[16px] font-semibold text-gray-700">
          IDEAL FOR
        </div>
            <h2 className="text-[24px]  sm:text-[32px] lg:text-[40px] text-center font-bold text-black mb-4 mt-10 lg:mt-12" style={{ fontFamily: 'Tinos', fontWeight: 700, letterSpacing: '1.1px' }}>
              Chapter Highlights Of{" "}
              <span className="text-[#D4AF37] ">
                Real Estate Joint Ventures Simplified Book
              </span>{" "}
            </h2>
            <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-black text-center" style={{ lineHeight: '1.6' }}>
              A quick snapshot of the most impactful lessons, frameworks, and strategies you’ll discover inside the book.            </p>
          </div>

           <div className="flex justify-center md:justify-center md:mt-3 lg:mt-8">
                  <img
                    src={imgg1} style={{
   
  }}
className="w-full border-14 mt-5 sm:mt-0 max-w-xl h-[280px] sm:h-[310px] sm:mt-4 shadow-md"                    
                  />
                </div>

          {/* Chapters */}
          <div className="space-y-0 mt-15 lg:px-5 xl:px-0 md:px-10">
            {chapters.map((chapter, index) => (
              <div key={index} className="relative">
                {/* Content Layout */}
                <div className={`flex flex-col sm:flex-row ${index % 2 === 0 ? 'sm:flex-row-reverse' : 'sm:flex-row'} items-center gap-4 sm:gap-6 mb-8`}>
                  {/* Number Badge */}
                  <div className="relative flex-shrink-0 order-2 sm:order-1">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] rounded-full flex items-center justify-center text-black text-[16px] sm:text-[18px] lg:text-[20px] shadow-lg z-10 relative ${index % 2 === 0 ? 'sm:-mr-8 lg:-mr-20' : 'sm:-ml-8 lg:-ml-20'}`}>
                      {chapter.number}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`flex-1 bg-[#FAF8FB] rounded-lg p-4 sm:p-5 lg:p-6 shadow-md border border-[#FAF8FB] order-1 sm:order-2 ${index % 2 === 0 ? 'sm:text-right' : 'sm:text-justify'}`}>
                    <h3 className="font-ibmplex text-[16px] sm:text-[18px] lg:text-[20px] font-bold text-black mb-2" style={{ fontFamily: 'Tinos' }}>
                      {chapter.title}
                    </h3>
                    <p className="text-[13px] sm:text-[14px] lg:text-[16px] text-[#000000BF] leading-relaxed" style={{ lineHeight: '1.5' }}>
                      {chapter.description}
                    </p>
                  </div>
                </div>
                {/* Connecting Line */}
                {index < chapters.length - 1 && (
                  <div className="hidden sm:block absolute left-1/2 top-full w-1 h-8 bg-black -translate-x-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
      {/* FAQ Items */}
      <div id='faqs' className="bg-[#FFFDF9] py-10 lg:py-16 px-4 text-black xl:-mt-7">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <h2 className="text-[#000] font-ibmplex text-center text-[35px] sm:text-[37px] lg:text-[50px] font-bold mb-8 lg:mb-12 leading-tight" style={{ fontFamily: 'Cormorant Garamond' }}>
            Frequently Asked<span className="text-[#D4AF37] font-semibold"> Questions</span>
          </h2>

          {/* FAQ Items */}
          <div className="space-y-3 lg:space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-[8px] border border-[#D4AF37] overflow-hidden transition-all duration-200 hover:shadow-md"
              >
                {/* Question Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-4 sm:px-6 py-3 sm:py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm sm:text-base lg:text-lg font-medium text-gray-800 pr-4">
                    {faq.question}
                  </span>
                  <span className="bg-gradient-to- from-[#C926B3] to-[#51276E] cursor-pointer" >
                    {openIndex === index ? (
                      <X className="w-5 h-5 sm:w-6 sm:h-6" />
                    ) : (
                      <Plus className="w-5 h-5 sm:w-6 sm:h-6" />
                    )}
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                  <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-1 sm:pt-2">
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className='flex flex-col sm:flex-row gap-4 mt-12 ml-6 sm:ml-0  justify-center'>
            <button
              onClick={() =>
                (window.location.href = `/books/rejvs/checkout?type=hardcopy&reference=${ref}`)
              }
              className="flex items-center animate-bounce cursor-pointer justify-center gap-2 hover:from-[#fff] hover:via-[#F4E4B8] hover:to-[#f2f2f2] rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] px-6 py-3 text-black font-medium text-[18px] hover:bg-[#5a4311] 
               max-[768px]:w-[90%] max-[768px]:py-4 text-black "
            >
              <span><svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_6205_6026)">
                  <path d="M11 6.41797V19.2513" stroke="black" stroke-width="1.83323" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M2.74865 16.4992C2.50554 16.4992 2.2724 16.4027 2.1005 16.2308C1.9286 16.0589 1.83203 15.8257 1.83203 15.5826V3.66662C1.83203 3.42351 1.9286 3.19037 2.1005 3.01847C2.2724 2.84657 2.50554 2.75 2.74865 2.75H7.33172C8.30413 2.75 9.23671 3.13629 9.9243 3.82388C10.6119 4.51148 10.9982 5.44405 10.9982 6.41646C10.9982 5.44405 11.3845 4.51148 12.0721 3.82388C12.7597 3.13629 13.6922 2.75 14.6646 2.75H19.2477C19.4908 2.75 19.724 2.84657 19.8959 3.01847C20.0678 3.19037 20.1643 3.42351 20.1643 3.66662V15.5826C20.1643 15.8257 20.0678 16.0589 19.8959 16.2308C19.724 16.4027 19.4908 16.4992 19.2477 16.4992H13.748C13.0187 16.4992 12.3193 16.7889 11.8036 17.3046C11.2879 17.8203 10.9982 18.5198 10.9982 19.2491C10.9982 18.5198 10.7085 17.8203 10.1928 17.3046C9.67708 16.7889 8.97764 16.4992 8.24834 16.4992H2.74865Z" stroke="black" stroke-width="1.83323" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <defs>
                  <clipPath id="clip0_6205_6026">
                    <rect width="21.9988" height="21.9988" fill="white" />
                  </clipPath>
                </defs>
              </svg>

              </span> Get Your Hard Copy Now
            </button>

            {/* eBook Button */}
            <button
              onClick={() =>
                (window.location.href = `/books/rejvs/checkout?type=ebook&reference=${ref}`)
              }
             className="flex items-center animate-bounce cursor-pointer justify-center gap-2 hover:from-[#fff] hover:via-[#F4E4B8] hover:to-[#f2f2f2] rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#F4E4B8] to-[#D4AF37] px-6 py-3 text-black font-medium text-[18px] hover:bg-[#5a4311] 
               max-[768px]:w-[90%] max-[768px]:py-4 text-black "
            >
              {/* <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
      <path fill="currentColor" fillRule="evenodd" d="M7.238 3.044C5.652 2.182 3.75 3.32 3.75 5.033v13.934c0 1.714 1.902 2.851 3.488 1.989l12.812-6.967c1.6-.87 1.6-3.108 0-3.977zM2.25 5.033c0-2.905 3.167-4.687 5.705-3.306l12.812 6.967c2.644 1.438 2.644 5.174 0 6.612L7.955 22.273c-2.538 1.38-5.705-.4-5.705-3.306z" />
    </svg> */}
              <span className='flex text-black'><Download className='mr-2 text-black' />Get Your Digital Copy Now</span>

            </button>
          </div>
        </div>
      </div>
    <footer className="bg-[#000] text-white pb-3 sm:pb-20  lg:px-4">
        <div className="max-w-7xl mx-auto  px-6 sm:px-18 pt-6 pb-12 md:pt-8 md:pb-16">
          
          {/* Logo Section - Full Width */}
          <div className="mb-6 mt-15 mr-5 ">
            <img loading = "lazy"
              src={logo}
              alt="1XL Infra Logo"
              className="h-12 xl:w-90 lg:w-80 md:w-65 pb-2 w-auto -mb-18 lg:-ml-12 sm:-mr-5"
            />
          </div>

          {/* Main Footer Content */}
          <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* About the Book */}
            <div>
              <p className="text-white w-[358px] md:w-[320px] mt-15 lg:-ml-8 text-[14px] md:text-[16px] px-5 -ml-5 md:ml-0 leading-relaxed text-justify">
                An easy-to-follow, highly practical manual for investors entering Dubai’s powerful JV ecosystem. From legal clarity to profit-sharing models, it gives you everything you need to start and scale Joint Ventures.                          </p>
            </div>

            {/* Quick Links */}
            <div className='lg:ml-22  xl:ml-35 w-full'>
              <h3 className="text-[20px] font-bold mb-2 text-[#F9C646]">Quick Links</h3>
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.src}
                      className="text-white text-sm md:text-[18px] transition-all inline-block  rounded-md hover:bg-white/10"
                    >
                      {link.link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div className='lg:ml-20 xl:ml-27 w-full'>
              <h3 className="text-[20px] font-bold mb-2 text-[#F9C646]">Legal</h3>
              <ul className="space-y-1">
                {[
                  { name: "Privacy Policy", path: "/books/rejvs/privacy-policy" },
                  { name: "Terms & Conditions", path: "/books/rejvs/terms" },
                  { name: "Return Policy", path: "/books/rejvs/return-policy" },
                  { name: "Shipping Policy", path: "/books/rejvs/shipping-policy" },
                  { name: "Payment Policy", path: "/books/rejvs/payment-policy" },
                  { name: "Cookie Policy", path: "/books/rejvs/cookie-policy" },
                ].map((item, idx) => (
                  <li key={idx}>
                    <a
                      href={item.path}
                      className="text-white hover:text-white text-sm md:text-[18px] transition-all inline-block px-0 rounded-md hover:bg-white/10"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>


            {/* Connect With Us */}
            <div className='lg:ml-6 xl:ml-20'>
              <h3 className="text-[20px] font-bold mb-2 text-[#F9C646]">Connect With Us</h3>

              {/* Email */}
              <a
  href="mailto:mamata@DrMamataJain.com"
  onClick={(e) => {
    if (window.innerWidth > 768) {
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=mamata@DrMamataJain.com",
        "_blank"
      );
      e.preventDefault();
    }
  }}
  className="flex items-center gap-2 text-gray-200 hover:text-white hover:bg-white/10 text-sm mb-6 group cursor-pointer"
>
                                <svg
                                    className="w-5 h-5 flex-shrink-0"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span className="text-[15px] ">mamata@DrMamataJain.com</span>
                            </a>

              <div className="flex flex-nowrap gap-1.5 pb-4">
                <a
                  href="https://www.instagram.com/MamataJain1XL/"
                  className="relative group w-6 h-6 border border-white bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Instagram"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Instagram
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/company/MamataJain1XL/"
                  className="relative group w-6 h-6 border border-white bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="LinkedIn"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    LinkedIn
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>

                <a
                  href="https://www.facebook.com/MamataJain1XL/"
                  className="relative group w-6 h-6 border border-white bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Facebook"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Facebook
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                <a
                  href="https://www.youtube.com/@MamataJain1XL"
                  className="relative group w-6 h-6 border border-white bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="YouTube"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    YouTube
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                <a
                  href="https://x.com/MamataJain1XL"
                  className="relative group w-6 h-6 border border-white bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="X"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    X
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                <a
                  href="https://www.threads.com/@MamataJain1XL"
                  className="relative group w-6 h-6 border border-white bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Threads"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Threads
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fill="#fff"
                      d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
                    />
                  </svg>
                </a>



                <a
                  href="https://www.pinterest.com/MamataJain1XL/"
                  className="relative group w-6 h-6 border border-white bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Pinterest"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Pinterest
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white my-8"></div>

          {/* Copyright */}


          <p className="text-center text-white text-[14px] -mb-25 pb-22">
            © 2026
            <a href="https://drmamatajain.com/" target="blank" className="hover:text-yellow-400 cursor-pointer"> Dr. Mamata Dhiraj Jain.  </a>
            All Rights Reserved.
          </p>

        </div>
      </footer>
    </div>

  );
}