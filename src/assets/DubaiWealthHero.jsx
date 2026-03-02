import React from 'react';
import bookimage from '../assets/bookimg.png'
import bgimage from '../assets/bgimage.jpg'
import bookimages1 from '../assets/bookimages1.png'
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
  return (
    <div className="min-h-screen -mb-10">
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
        className="w-full py-[6px] bg-gradient-to-r from-[#FFFECE] to-[#C89B3C] overflow-hidden"
        style={{ background: COLORS.bannerGradient }}
      >
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {Array(18).fill(0).map((_, i) => (
            <span
              key={i}
              className="inline-block mx-4 text-[16px] font-bold text-black tracking-normal marquee-mobile"
              style={{ display: "flex", alignItems: "center", gap: 3 }}
            >
              Limited Stock
              <span style={{ marginLeft: 4, display: 'inline-flex', position: 'relative', top: 2 }}>

                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.49935 7.52116C9.27504 7.52116 9.08715 7.44516 8.93568 7.29316C8.78421 7.14116 8.70821 6.95327 8.70768 6.72949C8.70715 6.50571 8.78315 6.31783 8.93568 6.16583C9.08821 6.01383 9.2761 5.93783 9.49935 5.93783C9.7226 5.93783 9.91075 6.01383 10.0638 6.16583C10.2169 6.31783 10.2926 6.50571 10.291 6.72949C10.2894 6.95327 10.2134 7.14142 10.063 7.29395C9.9126 7.44648 9.72471 7.52221 9.49935 7.52116ZM8.70768 4.75033V0.791992H10.291V4.75033H8.70768ZM5.54102 17.417C5.1056 17.417 4.73299 17.2621 4.42318 16.9523C4.11338 16.6425 3.95821 16.2696 3.95768 15.8337C3.95715 15.3977 4.11232 15.0251 4.42318 14.7158C4.73404 14.4065 5.10665 14.2514 5.54102 14.2503C5.97538 14.2493 6.34825 14.4044 6.65964 14.7158C6.97103 15.0272 7.12593 15.3998 7.12435 15.8337C7.12277 16.2675 6.96786 16.6404 6.65964 16.9523C6.35142 17.2642 5.97854 17.4191 5.54102 17.417ZM13.4577 17.417C13.0223 17.417 12.6497 17.2621 12.3398 16.9523C12.03 16.6425 11.8749 16.2696 11.8743 15.8337C11.8738 15.3977 12.029 15.0251 12.3398 14.7158C12.6507 14.4065 13.0233 14.2514 13.4577 14.2503C13.892 14.2493 14.2649 14.4044 14.5763 14.7158C14.8877 15.0272 15.0426 15.3998 15.041 15.8337C15.0394 16.2675 14.8845 16.6404 14.5763 16.9523C14.2681 17.2642 13.8952 17.4191 13.4577 17.417ZM0.791016 3.16699V1.58366H3.38372L6.74831 8.70866H12.29L15.3775 3.16699H17.1785L13.6952 9.46074C13.55 9.72463 13.3556 9.92915 13.1117 10.0743C12.8679 10.2194 12.6006 10.292 12.3098 10.292H6.41185L5.54102 11.8753H15.041V13.4587H5.54102C4.94727 13.4587 4.49522 13.2014 4.18489 12.6868C3.87456 12.1722 3.86479 11.651 4.1556 11.1232L5.22435 9.18366L2.37435 3.16699H0.791016Z" fill="#0D0D0D" />
                  <path d="M9.49935 7.52116C9.27504 7.52116 9.08715 7.44516 8.93568 7.29316C8.78421 7.14116 8.70821 6.95327 8.70768 6.72949C8.70715 6.50571 8.78315 6.31783 8.93568 6.16583C9.08821 6.01383 9.2761 5.93783 9.49935 5.93783C9.7226 5.93783 9.91075 6.01383 10.0638 6.16583C10.2169 6.31783 10.2926 6.50571 10.291 6.72949C10.2894 6.95327 10.2134 7.14142 10.063 7.29395C9.9126 7.44648 9.72471 7.52221 9.49935 7.52116ZM8.70768 4.75033V0.791992H10.291V4.75033H8.70768ZM5.54102 17.417C5.1056 17.417 4.73299 17.2621 4.42318 16.9523C4.11338 16.6425 3.95821 16.2696 3.95768 15.8337C3.95715 15.3977 4.11232 15.0251 4.42318 14.7158C4.73404 14.4065 5.10665 14.2514 5.54102 14.2503C5.97538 14.2493 6.34825 14.4044 6.65964 14.7158C6.97103 15.0272 7.12593 15.3998 7.12435 15.8337C7.12277 16.2675 6.96786 16.6404 6.65964 16.9523C6.35142 17.2642 5.97854 17.4191 5.54102 17.417ZM13.4577 17.417C13.0223 17.417 12.6497 17.2621 12.3398 16.9523C12.03 16.6425 11.8749 16.2696 11.8743 15.8337C11.8738 15.3977 12.029 15.0251 12.3398 14.7158C12.6507 14.4065 13.0233 14.2514 13.4577 14.2503C13.892 14.2493 14.2649 14.4044 14.5763 14.7158C14.8877 15.0272 15.0426 15.3998 15.041 15.8337C15.0394 16.2675 14.8845 16.6404 14.5763 16.9523C14.2681 17.2642 13.8952 17.4191 13.4577 17.417ZM0.791016 3.16699V1.58366H3.38372L6.74831 8.70866H12.29L15.3775 3.16699H17.1785L13.6952 9.46074C13.55 9.72463 13.3556 9.92915 13.1117 10.0743C12.8679 10.2194 12.6006 10.292 12.3098 10.292H6.41185L5.54102 11.8753H15.041V13.4587H5.54102C4.94727 13.4587 4.49522 13.2014 4.18489 12.6868C3.87456 12.1722 3.86479 11.651 4.1556 11.1232L5.22435 9.18366L2.37435 3.16699H0.791016Z" fill="#0D0D0D" />
                </svg>
              </span>
            </span>
          ))}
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
      <div
        className="w-full h-full absolute top-0 left-0 z-0 bg-image-container"
        style={{
          backgroundImage: `url(${bgimage})`,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: '0.08',
        }}
      />

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto pt-12 md:py-8 lg:py-16 text-center relative z-10">
        {/* Main Heading */}
        {/* HEADING */}
<div className="w-full lg:w-[1153px] mx-auto px-4">
  <h1
    className="
      hero-heading
      font-bold text-gray-800 mb-6
      text-2xl sm:text-3xl md:text-4xl lg:text-[40px]
    "
    style={{ fontFamily: "Tinos, serif" }}
  >
    The Book That’s{" "}
    <span style={{ color: COLORS.heading }}>
      Quietly Reshaping Real Estate Marketing{" "}
    </span>
    in the UAE
  </h1>
</div>

{/* SUBTITLE */}
<div className="mt-4 md:mt-7 px-4">
  <p
    className="
      hero-subtitle
      mx-auto text-center capitalize mb-8
      text-sm sm:text-base md:text-lg lg:text-[18px]
      max-w-[95%] md:max-w-[720px] lg:max-w-[890px]
    "
    style={{
      fontFamily: "Inter, sans-serif",
      fontWeight: 400,
      letterSpacing: "-0.45px",
      color: COLORS.subtitle,
    }}
  >
    A groundbreaking guide revealing 30 unconventional guerrilla marketing
    strategies that help developers cut costs, boost sales, and emotionally
    connect with the UAE’s multicultural buyer segments.
  </p>
</div>

{/* FEATURE BOXES */}
<div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mb-8 px-4">
  {/* Box 1 */}
  <div
    className="
      flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-3 sm:py-4
      rounded-xl bg-white shadow-lg
      w-full sm:w-[90%] md:w-[70%] lg:w-auto
    "
  >
    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#C89B3C33] text-[#C89B3C] flex items-center justify-center flex-shrink-0">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        className="sm:w-6 sm:h-6"
      >
        <path
          fill="currentColor"
          d="m8.85 16.825l3.15-1.9l3.15 1.925l-.825-3.6l2.775-2.4l-3.65-.325l-1.45-3.4l-1.45 3.375l-3.65.325l2.775 2.425zm-1.525 2.098l1.24-5.313l-4.123-3.572l5.431-.47L12 4.557l2.127 5.01l5.43.47l-4.123 3.572l1.241 5.313L12 16.102zM12 12.25"
        />
      </svg>
    </span>
    <span
      className="
        font-inter text-sm sm:text-base md:text-[17px] lg:text-[19px] text-gray-800 font-normal
        flex-1
        lg:w-[193px] lg:h-[40px]
      "
    >
      30 Guerrilla Campaign Blueprints
    </span>
  </div>

  {/* Box 2 */}
  <div
    className="
      flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-3 sm:py-4
      rounded-xl bg-white shadow-lg
      w-full sm:w-[90%] md:w-[70%] lg:w-auto
    "
  >
    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#C89B3C33] flex items-center justify-center flex-shrink-0">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        className="sm:w-6 sm:h-6"
      >
        <path
          fill="#C89B3C"
          d="M12 22q-3.475-.875-5.738-3.988T4 11.1V5l8-3l8 3v6.1q0 3.8-2.262 6.913T12 22m0-2.1q2.6-.825 4.3-3.3t1.7-5.5V6.375l-6-2.25l-6 2.25V11.1q0 3.025 1.7 5.5t4.3 3.3m0-7.9"
        />
      </svg>
    </span>
    <span
      className="
        font-inter text-sm sm:text-base md:text-[17px] lg:text-[19px] text-gray-800 font-normal
        flex-1
        lg:w-[198px] lg:h-[37px]
      "
    >
      UAE-Focused Insights
    </span>
  </div>

  {/* Box 3 */}
  <div
    className="
      flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-3 sm:py-4
      rounded-xl bg-white shadow-lg
      w-full sm:w-[90%] md:w-[70%] lg:w-auto
    "
  >
    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#C89B3C33] flex items-center justify-center flex-shrink-0">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        className="sm:w-6 sm:h-6"
      >
        <path
          fill="#C89B3C"
          d="M21.92 6.62a1 1 0 0 0-.54-.54A1 1 0 0 0 21 6h-5a1 1 0 0 0 0 2h2.59L13 13.59l-3.29-3.3a1 1 0 0 0-1.42 0l-6 6a1 1 0 0 0 0 1.42a1 1 0 0 0 1.42 0L9 12.41l3.29 3.3a1 1 0 0 0 1.42 0L20 9.41V12a1 1 0 0 0 2 0V7a1 1 0 0 0-.08-.38"
        />
      </svg>
    </span>
    <span
      className="
        font-inter text-sm sm:text-base md:text-[17px] lg:text-[19px] text-gray-800 font-normal
        flex-1
        lg:w-[198px] lg:h-[40px]
      "
    >
      For Developers &amp; Marketers
    </span>
  </div>
</div>

    


        {/* CTA Buttons */}
       <div className="flex flex-wrap justify-center gap-4 mb-6 
                max-[768px]:flex-col max-[768px]:items-center max-[768px]:w-full">

  {/* Hardcopy Button */}
  <button
    onClick={() =>
      (window.location.href = "/books/gmre/checkout?type=hardcopy")
    }
    className="flex items-center animate-bounce justify-center gap-2 rounded-lg bg-[#C89B3C] px-6 py-3 text-white font-medium text-[18px] hover:bg-[#5a4311] 
               max-[768px]:w-[90%] max-[768px]:py-4"
  >
    📘 Get Your Hard Copy Now
  </button>

  {/* eBook Button */}
  <button
    onClick={() =>
      (window.location.href = "/books/gmre/checkout?type=ebook")
    }
    className="flex items-center animate-bounce justify-center gap-2 rounded-lg bg-white px-6 py-3 text-[#C89B3C] border border-[#C89B3C] font-medium text-[16px] hover:bg-[#C89B3C] hover:text-black transition-colors duration-200
               max-[768px]:w-[90%] max-[768px]:py-4"
  >
    {/* <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
      <path fill="currentColor" fillRule="evenodd" d="M7.238 3.044C5.652 2.182 3.75 3.32 3.75 5.033v13.934c0 1.714 1.902 2.851 3.488 1.989l12.812-6.967c1.6-.87 1.6-3.108 0-3.977zM2.25 5.033c0-2.905 3.167-4.687 5.705-3.306l12.812 6.967c2.644 1.438 2.644 5.174 0 6.612L7.955 22.273c-2.538 1.38-5.705-.4-5.705-3.306z" />
    </svg> */}
    <span>📥 Get Your Digital Copy Now</span>
    
  </button>
  {/* Parent section: relative so absolute children can be positioned */}
{/* Parent section: relative so absolute children can be positioned */}
{/* AFTER the buttons, inside the same parent <div> */}
{/* Simple mobile/tablet version (image just sits in the flow) */}
<section className="w-full mt-8 md:mt-10 lg:hidden">
  <div className="flex justify-center px-4">
    <img loading = "lazy"
      src={bookimages1}
      alt="Book preview"
      className="
        w-full
        max-w-[260px]       /* phones */
        sm:max-w-[320px]    /* bigger phones */
        md:max-w-[380px]    /* tablets */
        h-auto
        object-contain
      "
    />
  </div>
</section>

{/* Original desktop layout, unchanged, only visible on lg+ */}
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

  {/* Full-height area that contains rest of section content (if any) */}
  <div className="w-full bg-white pt-0">
    {/* other content that sits below the image (if any) */}
  </div>

  {/* ABSOLUTE centered image (desktop only) */}
  <div
    className="
      absolute left-[65%] -translate-x-1/2 -translate-y-1/2
      top-[25%] w-[926px]
      pl-25
    "
  >
    <img loading = "lazy"
      src={bookimages1}
      alt="Book preview"
      className="
        w-full
        max-w-[604px]
        h-auto
        object-contain lg:-mb-5
      "
    />
  </div>
</section>



</div>



      </div>
    </div>
  );
}