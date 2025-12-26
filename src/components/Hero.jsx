// import React, { useEffect, useRef, useState } from "react";
// import Button from "./Button";
// import { TiLocationArrow } from "react-icons/ti";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/all";

// gsap.registerPlugin(ScrollTrigger);

// // --- Data for our 7 animated videos ---
// // We define their final positions using Tailwind CSS classes.
// // Since we have 3 video files, we'll cycle through them using the modulo operator.
// const videoData = [
//   { id: 1, className: "w-[22%] right-[24%] bottom-[15%] z-[9]" }, // Corresponds to ig1
//   { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]" }, // Corresponds to ig2
//   { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]" },    // Corresponds to ig3
//   { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]" },    // Corresponds to ig4
//   { id: 5, className: "w-[25%] bottom-[10%] z-[3]" },           // Corresponds to ig5
//   { id: 6, className: "w-[17%] right-[28%] z-[2]" },            // Corresponds to ig6
//   { id: 7, className: "w-[17%] bottom-[21%] z-[1]" },           // Corresponds to ig7
// ];

// const Hero = () => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadedVideos, setLoadedVideos] = useState(0);

//   const heroRef = useRef(null); // Ref for the main hero container
//   const videoRefs = useRef([]); // Ref to hold an array of video element refs
//   const headingRef = useRef(null); // Ref for the central heading

//   const totalVideos = videoData.length;

//   // Function to get video source, cycling through the 3 available videos
//   const getVideoSrc = (index) => `videos/hero-${(index % 3) + 1}.mp4`;

//   // --- Loading Logic ---
//   const handleVideoLoad = () => {
//     setLoadedVideos((prev) => prev + 1);
//   };

//   useEffect(() => {
//     // When all videos have loaded, hide the loader
//     if (loadedVideos >= totalVideos) {
//       setIsLoading(false);
//     }
//   }, [loadedVideos, totalVideos]);

//   // --- GSAP Animations ---
//   useGSAP(() => {
//     // Don't run animations until all videos are loaded
//     if (!isLoading) {
//       // 1. ENTRY ANIMATION (like the 'loader' function in the example)
//       const tl = gsap.timeline();

//       // Animate the central "Gaming" heading into view
//       tl.from(headingRef.current, {
//         y: "100%",
//         duration: 0.8,
//         ease: "power3.out",
//         delay: 0.2,
//       });

//       // Animate the videos from the center outwards
//       tl.from(videoRefs.current, {
//         scale: 0,
//         opacity: 0,
//         duration: 1.2,
//         ease: "power3.out",
//         stagger: 0.1, // Stagger the animation for each video
//       }, "-=0.5"); // Start this animation slightly before the previous one ends

//       // Fade in the other text elements
//       tl.from("#hero-text-content > *", {
//         opacity: 0,
//         y: 20,
//         duration: 0.5,
//         stagger: 0.2,
//       });

//       // 2. SCROLL-BASED ANIMATION (like the 'pgOne' function)
//       gsap.to(videoRefs.current, {
//         x: (i) => videoData[i].className.includes('left') ? '-150%' : '150%',
//         y: (i) => videoData[i].className.includes('top') ? '-150%' : '150%',
//         ease: "power1.inOut",
//         scrollTrigger: {
//           trigger: heroRef.current,
//           start: "top top",
//           end: "bottom top",
//           scrub: 2, // Smooth scrubbing
//         },
//       });

//       // Pin the hero section while the scroll animation happens
//       ScrollTrigger.create({
//         trigger: heroRef.current,
//         start: "top top",
//         end: "bottom top",
//         pin: true,
//         pinSpacing: false, // Don't add extra space after pinning
//       });
//     }
//   }, [isLoading]); // Rerun this when isLoading changes to false

//   return (
//     <>
//       {isLoading && (
//         <div className="flex-center fixed inset-0 z-[100] bg-violet-50">
//           <div className="three-body">
//             <div className="three-body__dot" />
//             <div className="three-body__dot" />
//             <div className="three-body__dot" />
//           </div>
//         </div>
//       )}
//       <div ref={heroRef} className="relative h-screen w-screen overflow-hidden bg-[#151519]">
//         {/* Central "Gaming" Heading */}
//         <div className="absolute-center z-10 overflow-hidden">
//           <h1 ref={headingRef} className="special-font hero-heading text-white">
//             G<b>a</b>ming
//           </h1>
//         </div>

//         {/* The 7 video elements, absolutely positioned */}
//         {videoData.map((video, i) => (
//           <video
//             key={video.id}
//             ref={(el) => (videoRefs.current[i] = el)}
//             src={getVideoSrc(i)}
//             className={`absolute object-cover ${video.className}`}
//             autoPlay
//             loop
//             muted
//             playsInline // Important for mobile browsers
//             onLoadedData={handleVideoLoad}
//             onError={handleVideoLoad} // Treat error as loaded to not block the UI
//           />
//         ))}

//         {/* Top-left text content and button */}
//         {/* <div id="hero-text-content" className="absolute left-0 top-0 z-40 size-full">
//           <div className="mt-24 px-5 sm:px-10">
//             <h1 className="special-font hero-heading text-blue-100">redefine</h1>
//             <p className="mb-5 max-w-64 font-robert-regular text-blue-100">
//               Enter the Metagame Layer <br />
//               Unleash the Play Economy
//             </p>
//             <Button
//               id="watch-trailer"
//               title="Watch Trailer"
//               leftIcon={<TiLocationArrow />}
//               containerClass="!bg-yellow-300 flex-center gap-1"
//             />
//           </div>
//         </div> */}

//         {/* Small text at the bottom */}
//         <h4 className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm font-light text-gray-400 z-50">
//             Unleash the new reality
//         </h4>
//       </div>
//       {/* This div is to create space for the scroll animation to be visible */}
//       <div className="h-screen bg-gray-900">
//         <h2 className="text-white text-5xl text-center pt-40">Next Section Starts Here</h2>
//       </div>
//     </>
//   );
// };

// export default Hero;

//              <svg width="1320" height="2149" viewBox="0 0 1320 2149" fill="none" xmlns="http://www.w3.org/2000/svg">
// <path d="M445.572 149.453C497.402 -36.4302 1005.7 -47.7057 1167.75 115.376C1329.8 278.457 -94.1691 330.837 283.522 577.846C661.213 824.856 1456.63 687.379 1298.1 930.784C1139.57 1174.19 -301.269 1371.35 58.0602 1651.26C417.39 1931.18 1449.58 2011.51 1167.75 2052.88C885.927 2094.26 732.331 2151.71 737.968 2147.81" stroke="black"/>
// </svg>

// import React, { useEffect, useRef, useState } from "react";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/all";

// gsap.registerPlugin(ScrollTrigger);

// // --- Data for our 7 animated images ---
// const imageData = [
//   { id: 1, className: "w-[22%] right-[24%] bottom-[15%] z-[9]" },
//   { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]" },
//   { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]" },
//   { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]" },
//   { id: 5, className: "w-[25%] bottom-[40%] z-[3]" },
//   { id: 6, className: "w-[27%] right-[28%] z-[2]" },
// ];

// const Hero = () => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadedImages, setLoadedImages] = useState(0);

//   const heroRef = useRef(null);
//   const imageRefs = useRef([]);
//   const headingRef = useRef(null);

//   const totalImages = imageData.length;

//   const getImageSrc = (index) => `/img/edu-${(index % 7) + 1}.jpg`;
//   // Put your 7 educational images in /public/images as edu-1.jpg, edu-2.jpg, etc.

//   const handleImageLoad = () => {
//     setLoadedImages((prev) => prev + 1);
//   };

//   useEffect(() => {
//     if (loadedImages >= totalImages) {
//       setIsLoading(false);
//     }
//   }, [loadedImages, totalImages]);

//   useGSAP(() => {
//     if (!isLoading) {
//       const tl = gsap.timeline();

//       // Animate heading
//       tl.from(headingRef.current, {
//         y: "100%",
//         duration: 0.8,
//         ease: "power3.out",
//         delay: 0.2,
//       });

//       // Animate images from center outwards
//       tl.from(
//         imageRefs.current,
//         {
//           scale: 0,
//           opacity: 0,
//           duration: 1.2,
//           ease: "power3.out",
//           stagger: 0.1,
//         },
//         "-=0.5"
//       );

//       // Scroll-based animation
//       gsap.to(imageRefs.current, {
//         x: (i) => (imageData[i].className.includes("left") ? "-150%" : "150%"),
//         y: (i) => (imageData[i].className.includes("top") ? "-150%" : "150%"),
//         ease: "power1.inOut",
//         scrollTrigger: {
//           trigger: heroRef.current,
//           start: "top top",
//           end: "bottom top",
//           scrub: 2,
//         },
//       });

//       ScrollTrigger.create({
//         trigger: heroRef.current,
//         start: "top top",
//         end: "bottom top",
//         pin: true,
//         pinSpacing: false,
//       });
//     }
//   }, [isLoading]);

//   return (
//     <>
//       {isLoading && (
//         <div className="flex-center fixed inset-0 z-[100] bg-violet-50">
//           <div className="three-body">
//             <div className="three-body__dot" />
//             <div className="three-body__dot" />
//             <div className="three-body__dot" />
//           </div>
//         </div>
//       )}
//       <div
//         ref={heroRef}
//         className="relative h-screen w-screen overflow-hidden bg-gray-100"
//       >
//         {/* Central "DreamDesk" Heading */}
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 overflow-hidden">
//           <h1
//             ref={headingRef}
//             className="text-6xl md:text-8xl lg:text-[15rem] font-semibold text-gray-800 flex items-center justify-center"
//           >
//             DRE
//             <span className="inline-block mx-2">
//               {/* The airplane that will take off */}
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 viewBox="0 0 100 100"
//                 width="200"
//                 height="300"
//                 role="img"
//                 aria-label="Red paper plane"
//               >
//                 <polygon points="50,2 6,98 42,88" fill="#ef4444" />

//                 <polygon points="50,2 58,88 94,98" fill="#f43f5e" />

//                 <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />

//                 <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//               </svg>
//             </span>
//             MDESK
//           </h1>
//         </div>

//         {/* The 7 educational images */}
//         {imageData.map((image, i) => (
//           <img
//             key={image.id}
//             ref={(el) => (imageRefs.current[i] = el)}
//             src={getImageSrc(i)}
//             alt={`Educational ${i + 1}`}
//             className={`absolute object-cover ${image.className}`}
//             onLoad={handleImageLoad}
//             onError={handleImageLoad}
//           />
//         ))}

//         {/* Bottom text */}
//         <h4 className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm font-light text-gray-400 z-50">
//           Unleash the new reality
//         </h4>
//       </div>

//       {/* Spacer section */}
//       <div className="h-screen bg-gray-900">
//         <h2 className="text-white text-5xl text-center pt-40">
//           Next Section Starts Here
//         </h2>
//       </div>
//     </>
//   );
// };

// export default Hero;

// import React, { useEffect, useRef, useState } from "react";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/all";

// gsap.registerPlugin(ScrollTrigger);

// // --- Data for our 7 animated images ---
// const imageData = [
//   { id: 1, className: "w-[22%] right-[24%] bottom-[15%] z-[9]" },
//   { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]" },
//   { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]" },
//   { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]" },
//   { id: 5, className: "w-[25%] bottom-[40%] z-[3]" },
//   { id: 6, className: "w-[27%] right-[28%] z-[2]" },
// ];

// const Hero = () => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadedImages, setLoadedImages] = useState(0);

//   const heroRef = useRef(null);
//   const imageRefs = useRef([]);
//   const headingRef = useRef(null);
//   const planeRef = useRef(null);
//   const flyingTextRef = useRef(null);

//   const totalImages = imageData.length;

//   const getImageSrc = (index) => `/img/edu-${(index % 7) + 1}.jpg`;

//   const handleImageLoad = () => {
//     setLoadedImages((prev) => prev + 1);
//   };

//   useEffect(() => {
//     if (loadedImages >= totalImages) {
//       setIsLoading(false);
//     }
//   }, [loadedImages, totalImages]);

//   useGSAP(() => {
//     if (!isLoading) {
//       const tl = gsap.timeline();

//       // Animate heading
//       tl.from(headingRef.current, {
//         y: "100%",
//         duration: 0.8,
//         ease: "power3.out",
//         delay: 0.2,
//       });

//       // Animate images from center outwards
//       tl.from(
//         imageRefs.current,
//         {
//           scale: 0,
//           opacity: 0,
//           duration: 1.2,
//           ease: "power3.out",
//           stagger: 0.1,
//         },
//         "-=0.5"
//       );

//       // Set initial position for flying plane (hidden at center)
//       gsap.set(planeRef.current, {
//         x: 0,
//         y: 0,
//         scale: 0,
//         opacity: 0,
//         transformOrigin: "center center",
//       });

//       // Set initial position for flying text (hidden)
//       gsap.set(flyingTextRef.current, {
//         opacity: 0,
//         y: -20,
//       });

//       // Scroll-based animation for images
//       gsap.to(imageRefs.current, {
//         x: (i) => (imageData[i].className.includes("left") ? "-150%" : "150%"),
//         y: (i) => (imageData[i].className.includes("top") ? "-150%" : "150%"),
//         ease: "power1.inOut",
//         scrollTrigger: {
//           trigger: heroRef.current,
//           start: "top top",
//           end: "bottom top",
//           scrub: 2,
//         },
//       });

//       // Flying plane animation
//       ScrollTrigger.create({
//         trigger: heroRef.current,
//         start: "top top",
//         end: "bottom+=150% top",
//         scrub: 1,
//         onUpdate: (self) => {
//           const progress = self.progress;

//           if (progress > 0.02) {
//             // Hide static plane in text
//             gsap.set("#static-plane", { opacity: 0 });

//             // Show and animate flying plane
//             gsap.set(planeRef.current, {
//               opacity: 1,
//               scale: 1 + (progress * 0.5), // Scale up as it flies
//               x: progress * window.innerWidth * 0.2, // Move slightly right
//               y: progress * window.innerHeight * 2, // Move down
//               rotation: progress * 180, // Rotate as it flies
//             });

//             // Show flying text
//             if (progress > 0.1 && progress < 0.8) {
//               gsap.set(flyingTextRef.current, {
//                 opacity: 1 - (progress - 0.1) * 2, // Fade out as it progresses
//                 y: -20 + (progress * 100),
//               });
//             } else {
//               gsap.set(flyingTextRef.current, { opacity: 0 });
//             }
//           } else {
//             // Show static plane in text
//             gsap.set("#static-plane", { opacity: 1 });
//             gsap.set(planeRef.current, { opacity: 0 });
//             gsap.set(flyingTextRef.current, { opacity: 0 });
//           }
//         },
//       });

//       // Pin the hero section
//       ScrollTrigger.create({
//         trigger: heroRef.current,
//         start: "top top",
//         end: "bottom+=150% top",
//         pin: true,
//         pinSpacing: true,
//       });
//     }
//   }, [isLoading]);

//   return (
//     <>
//       {/* Loading Screen */}
//       {isLoading && (
//         <div className="flex items-center justify-center fixed inset-0 z-[100] bg-violet-50">
//           <div className="three-body">
//             <div className="w-3 h-3 rounded-full bg-violet-500 animate-pulse mx-1"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-600 animate-pulse mx-1 animation-delay-200"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-700 animate-pulse mx-1 animation-delay-400"></div>
//           </div>
//         </div>
//       )}

//       <div
//         ref={heroRef}
//         className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100"
//       >
//         {/* Central "DreamDesk" Heading */}
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 overflow-hidden">
//           <h1
//             ref={headingRef}
//             className="text-6xl md:text-8xl lg:text-[15rem] font-bold text-gray-800 flex items-center justify-center tracking-tight"
//           >
//             DRE
//             <span className="inline-block mx-2 relative">
//               {/* Static plane in the text (will fade out when flying plane appears) */}
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 viewBox="0 0 100 100"
//                 width="200"
//                 height="300"
//                 role="img"
//                 aria-label="Red paper plane"
//                 className="transition-opacity duration-500"
//                 id="static-plane"
//               >
//                 <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//                 <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//                 <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//                 <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//               </svg>
//             </span>
//             MDESK
//           </h1>
//         </div>

//         {/* Flying Plane */}
//         <div
//           ref={planeRef}
//           className="absolute z-20 pointer-events-none"
//           style={{ transformOrigin: 'center center' }}
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             viewBox="0 0 100 100"
//             width="120"
//             height="120"
//             role="img"
//             aria-label="Flying red paper plane"
//             className="drop-shadow-lg"
//           >
//             <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//             <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//             <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//             <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//           </svg>

//           {/* Flying Text */}
//           <div
//             ref={flyingTextRef}
//             className="absolute -top-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
//           >
//             <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-lg font-semibold text-gray-700 shadow-lg border border-white/20">
//               ✈️ Flying to your dreams...
//             </span>
//           </div>
//         </div>

//         {/* The 7 educational images */}
//         {imageData.map((image, i) => (
//           <img
//             key={image.id}
//             ref={(el) => (imageRefs.current[i] = el)}
//             src={getImageSrc(i)}
//             alt={`Educational ${i + 1}`}
//             className={`absolute object-cover rounded-lg shadow-lg ${image.className}`}
//             onLoad={handleImageLoad}
//             onError={handleImageLoad}
//           />
//         ))}

//         {/* Bottom text */}
//         <h4 className="absolute bottom-8 left-1/2 -translate-x-1/2 text-base font-light text-gray-600 z-50 bg-white/70 backdrop-blur-sm px-6 py-2 rounded-full">
//           ✨ Unleash the new reality
//         </h4>
//       </div>

//       {/* Spacer section */}
//       <div className="h-screen ">
//         <div className="flex items-center justify-center h-full">
//           <h2 className="text-white text-5xl text-center font-light">
//             Your Dreams Take Flight Here
//             <div className="mt-4 text-lg text-gray-400 font-normal">
//               Continue scrolling to explore more
//             </div>
//           </h2>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Hero;

{
  /* <svg width="1320" height="2149" viewBox="0 0 1320 2149" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M445.572 149.453C497.402 -36.4302 1005.7 -47.7057 1167.75 115.376C1329.8 278.457 -94.1691 330.837 283.522 577.846C661.213 824.856 1456.63 687.379 1298.1 930.784C1139.57 1174.19 -301.269 1371.35 58.0602 1651.26C417.39 1931.18 1449.58 2011.51 1167.75 2052.88C885.927 2094.26 732.331 2151.71 737.968 2147.81" stroke="black"/>
</svg> */
}

// import React, { useEffect, useRef, useState } from "react";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/all";
// import { MotionPathPlugin } from "gsap/MotionPathPlugin";

// gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

// // --- Data for our 7 animated images ---
// const imageData = [
//   { id: 1, className: "w-[22%] right-[24%] bottom-[15%] z-[9]" },
//   { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]" },
//   { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]" },
//   { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]" },
//   { id: 5, className: "w-[25%] bottom-[40%] z-[3]" },
//   { id: 6, className: "w-[27%] right-[28%] z-[2]" },
// ];

// const Hero = () => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadedImages, setLoadedImages] = useState(0);

//   const heroRef = useRef(null);
//   const imageRefs = useRef([]);
//   const headingRef = useRef(null);
//   const planeRef = useRef(null);
//   const flyingTextRef = useRef(null);
//   const motionPathRef = useRef(null);

//   const totalImages = imageData.length;

//   const getImageSrc = (index) => `/img/edu-${(index % 7) + 1}.jpg`;

//   const handleImageLoad = () => {
//     setLoadedImages((prev) => prev + 1);
//   };

//   useEffect(() => {
//     if (loadedImages >= totalImages) {
//       setIsLoading(false);
//     }
//   }, [loadedImages, totalImages]);

//   useGSAP(() => {
//     if (!isLoading) {
//       const tl = gsap.timeline();

//       // Animate heading
//       tl.from(headingRef.current, {
//         y: "100%",
//         duration: 0.8,
//         ease: "power3.out",
//         delay: 0.2,
//       });

//       // Animate images from center outwards
//       tl.from(
//         imageRefs.current,
//         {
//           scale: 0,
//           opacity: 0,
//           duration: 1.2,
//           ease: "power3.out",
//           stagger: 0.1,
//         },
//         "-=0.5"
//       );

//       // Set initial position for flying plane (hidden at center)
//       gsap.set(planeRef.current, {
//         x: 0,
//         y: 0,
//         scale: 0,
//         opacity: 0,
//         transformOrigin: "center center",
//       });

//       // Set initial position for flying text (hidden)
//       gsap.set(flyingTextRef.current, {
//         opacity: 0,
//         y: -20,
//       });

//       // Smooth combined scroll animation with beautiful transitions
//       ScrollTrigger.create({
//         trigger: heroRef.current,
//         start: "top top",
//         end: "bottom+=500% top", // More scroll space for smooth transitions
//         scrub: 2, // Slower, smoother scrub
//         pin: true,
//         pinSpacing: true,
//         onUpdate: (self) => {
//           const progress = self.progress;

//           // Smooth plane popup transition (5-15% scroll)
//           if (progress > 0.05 && progress < 0.15) {
//             const popupProgress = (progress - 0.05) / 0.1; // 0-1 for popup phase

//             // Smooth plane popup with elastic ease effect
//             gsap.set(planeRef.current, {
//               opacity: popupProgress,
//               scale: popupProgress * 1.2,
//               rotation: popupProgress * 45,
//               y: -popupProgress * 20, // Small upward movement
//             });

//             // Gradually hide static plane
//             gsap.set("#static-plane", {
//               opacity: 1 - popupProgress,
//               scale: 1 - (popupProgress * 0.3)
//             });

//           }
//           // Main flying phase (15-90% scroll)
//           else if (progress >= 0.15) {
//             const flyProgress = Math.min(1, (progress - 0.15) / 0.75); // 0-1 for flying phase

//             // Ensure static plane is hidden and flying plane is visible
//             gsap.set("#static-plane", { opacity: 0, scale: 0.7 });
//             gsap.set(planeRef.current, { opacity: 1 });

//             // Smooth text movement upward (beautiful parallax effect)
//             gsap.set(headingRef.current.parentElement, {
//               y: -flyProgress * window.innerHeight * 1.2,
//               opacity: Math.max(0.1, 1 - (flyProgress * 0.8)), // Gentle fade
//               scale: Math.max(0.8, 1 - (flyProgress * 0.2)), // Subtle scale down
//               filter: `blur(${flyProgress * 2}px)`, // Gentle blur as it moves away
//             });

//             // Smooth images movement with staggered timing
//             imageRefs.current.forEach((img, i) => {
//               if (img) {
//                 const stagger = i * 0.1; // Staggered animation
//                 const adjustedProgress = Math.max(0, flyProgress - stagger);

//                 gsap.set(img, {
//                   x: imageData[i].className.includes("left")
//                     ? -adjustedProgress * 250
//                     : adjustedProgress * 250,
//                   y: imageData[i].className.includes("top")
//                     ? -adjustedProgress * 250
//                     : adjustedProgress * 250,
//                   opacity: Math.max(0.2, 1 - (adjustedProgress * 1.2)),
//                   scale: Math.max(0.7, 1 - (adjustedProgress * 0.3)),
//                   rotation: adjustedProgress * (i % 2 ? 15 : -15), // Gentle rotation
//                   filter: `blur(${adjustedProgress * 1}px)`,
//                 });
//               }
//             });

//             // Smooth plane flight path
//             gsap.set(planeRef.current, {
//               scale: Math.max(0.8, 1.2 - (flyProgress * 0.2)),
//               x: Math.sin(flyProgress * Math.PI * 2) * 100 + (flyProgress * window.innerWidth * 0.3), // Wavy path
//               y: flyProgress * window.innerHeight * 0.6, // Gentle downward movement
//               rotation: 45 + (flyProgress * 315), // Smooth rotation
//               filter: `drop-shadow(0 ${flyProgress * 10}px ${flyProgress * 20}px rgba(0,0,0,0.3))`,
//             });

//             // Flying text with smooth animations
//             if (flyProgress > 0.1 && flyProgress < 0.8) {
//               const textProgress = (flyProgress - 0.1) / 0.7;
//               gsap.set(flyingTextRef.current, {
//                 opacity: Math.sin(textProgress * Math.PI) * 0.9, // Smooth sine wave fade
//                 y: -20 + (textProgress * 50),
//                 x: Math.sin(textProgress * Math.PI * 3) * 20, // Gentle sway
//                 scale: 1 + (Math.sin(textProgress * Math.PI * 4) * 0.1), // Gentle pulse
//               });
//             } else {
//               gsap.set(flyingTextRef.current, { opacity: 0 });
//             }

//           }
//           // Initial state (0-5% scroll)
//           else {
//             gsap.set("#static-plane", { opacity: 1, scale: 1 });
//             gsap.set(planeRef.current, { opacity: 0, scale: 0 });
//             gsap.set(flyingTextRef.current, { opacity: 0 });
//             gsap.set(headingRef.current.parentElement, {
//               y: 0,
//               opacity: 1,
//               scale: 1,
//               filter: 'blur(0px)'
//             });

//             // Keep images in original position initially
//             imageRefs.current.forEach((img, i) => {
//               if (img) {
//                 gsap.set(img, {
//                   x: 0, y: 0,
//                   opacity: 1,
//                   scale: 1,
//                   rotation: 0,
//                   filter: 'blur(0px)'
//                 });
//               }
//             });
//           }
//         },
//       });
//     }
//   }, [isLoading]);

//   return (
//     <>
//       {/* Loading Screen */}
//       {isLoading && (
//         <div className="flex items-center justify-center fixed inset-0 z-[100] bg-violet-50">
//           <div className="three-body">
//             <div className="w-3 h-3 rounded-full bg-violet-500 animate-pulse mx-1"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-600 animate-pulse mx-1 animation-delay-200"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-700 animate-pulse mx-1 animation-delay-400"></div>
//           </div>
//         </div>
//       )}

//       <div
//         ref={heroRef}
//         className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100"
//       >
//         {/* Central "DreamDesk" Heading */}
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 overflow-hidden">
//           <h1
//             ref={headingRef}
//             className="text-6xl md:text-8xl lg:text-[15rem] font-bold text-gray-800 flex items-center justify-center tracking-tight"
//           >
//             DRE
//             <span className="inline-block mx-2 relative">
//               {/* Static plane in the text (will fade out when flying plane appears) */}
//               <svg
//                  ref={planeRef}
//                 xmlns="http://www.w3.org/2000/svg"
//                 viewBox="0 0 100 100"
//                 width="200"
//                 height="300"
//                 role="img"
//                 aria-label="Red paper plane"
//                 className="transition-opacity duration-500"
//                 id="static-plane"
//               >
//                 <path d="M445.572 149.453C497.402 -36.4302 1005.7 -47.7057 1167.75 115.376C1329.8 278.457 -94.1691 330.837 283.522 577.846C661.213 824.856 1456.63 687.379 1298.1 930.784C1139.57 1174.19 -301.269 1371.35 58.0602 1651.26C417.39 1931.18 1449.58 2011.51 1167.75 2052.88C885.927 2094.26 732.331 2151.71 737.968 2147.81" stroke="black"/>
//                 <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//                 <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//                 <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//                 <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//               </svg>
//             </span>
//             MDESK
//           </h1>
//         </div>

//         {/* Flying Plane - positioned at center initially */}
//         {/* <div
//           ref={planeRef}
//           className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             viewBox="0 0 100 100"
//             width="100"
//             height="100"
//             role="img"
//             aria-label="Flying red paper plane"
//             className="drop-shadow-lg"
//           >
//             <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//             <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//             <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//             <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//           </svg>

//           <div
//             ref={flyingTextRef}
//             className="absolute -top-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
//           >
//             <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-700 shadow-lg border border-white/20">
//               ✈️ Flying to your dreams...
//             </span>
//           </div>
//         </div> */}

//         {imageData.map((image, i) => (
//           <img
//             key={image.id}
//             ref={(el) => (imageRefs.current[i] = el)}
//             src={getImageSrc(i)}
//             alt={`Educational ${i + 1}`}
//             className={`absolute object-cover rounded-lg shadow-lg ${image.className}`}
//             onLoad={handleImageLoad}
//             onError={handleImageLoad}
//           />
//         ))}

//         {/* Bottom text */}
//         <h4 className="absolute bottom-8 left-1/2 -translate-x-1/2 text-base font-light text-gray-600 z-50 bg-white/70 backdrop-blur-sm px-6 py-2 rounded-full">
//           ✨ Unleash the new reality
//         </h4>
//       </div>

//       {/* Spacer section */}
//       <div className="h-screen bg-gradient-to-b from-gray-900 to-black">
//         <div className="flex items-center justify-center h-full">
//           <h2 className="text-white text-5xl text-center font-light">
//             Your Dreams Take Flight Here
//             <div className="mt-4 text-lg text-gray-400 font-normal">
//               Continue scrolling to explore more
//             </div>
//           </h2>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Hero;

// import React, { useEffect, useRef, useState } from "react";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/all";

// gsap.registerPlugin(ScrollTrigger);

// // --- Data for our 7 animated images ---
// const imageData = [
//   { id: 1, className: "w-[22%] right-[24%] bottom-[15%] z-[9]" },
//   { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]" },
//   { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]" },
//   { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]" },
//   { id: 5, className: "w-[25%] bottom-[40%] z-[3]" },
//   { id: 6, className: "w-[27%] right-[28%] z-[2]" },
// ];

// const Hero = () => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadedImages, setLoadedImages] = useState(0);

//   const heroRef = useRef(null);
//   const imageRefs = useRef([]);
//   const headingRef = useRef(null);
//   const planeRef = useRef(null);
//   const flyingTextRef = useRef(null);

//   const totalImages = imageData.length;

//   const getImageSrc = (index) => `/img/edu-${(index % 7) + 1}.jpg`;

//   const handleImageLoad = () => {
//     setLoadedImages((prev) => prev + 1);
//   };

//   useEffect(() => {
//     if (loadedImages >= totalImages) {
//       setIsLoading(false);
//     }
//   }, [loadedImages, totalImages]);

//   useGSAP(() => {
//     if (!isLoading) {
//       const tl = gsap.timeline();

//       // Animate heading
//       tl.from(headingRef.current, {
//         y: "100%",
//         duration: 0.8,
//         ease: "power3.out",
//         delay: 0.2,
//       });

//       // Animate images from center outwards
//       tl.from(
//         imageRefs.current,
//         {
//           scale: 0,
//           opacity: 0,
//           duration: 1.2,
//           ease: "power3.out",
//           stagger: 0.1,
//         },
//         "-=0.5"
//       );

//       // Set initial position for flying plane (hidden at center)
//       gsap.set(planeRef.current, {
//         x: 0,
//         y: 0,
//         scale: 0,
//         opacity: 0,
//         transformOrigin: "center center",
//       });

//       // Set initial position for flying text (hidden)
//       gsap.set(flyingTextRef.current, {
//         opacity: 0,
//         y: -20,
//       });

//       // Scroll-based animation for images (shorter duration)
//       gsap.to(imageRefs.current, {
//         x: (i) => (imageData[i].className.includes("left") ? "-150%" : "150%"),
//         y: (i) => (imageData[i].className.includes("top") ? "-150%" : "150%"),
//         ease: "power1.inOut",
//         scrollTrigger: {
//           trigger: heroRef.current,
//           start: "top top",
//           end: "bottom+=50% top", // Shorter animation for images
//           scrub: 2,
//         },
//       });

//       // Flying plane animation - longer duration, starts after images
//       ScrollTrigger.create({
//         trigger: document.body, // Use body as trigger for full page scroll
//         start: "top top",
//         end: "bottom bottom", // Full page scroll
//         scrub: 1,
//         onUpdate: (self) => {
//           const progress = self.progress;

//           if (progress > 0.05) { // Start plane animation after a bit of scroll
//             // Hide static plane in text
//             gsap.set("#static-plane", { opacity: 0 });

//             // Calculate plane position based on full page scroll
//             const planeProgress = Math.max(0, (progress - 0.05) / 0.95); // Normalize to 0-1

//             // Show and animate flying plane
//             gsap.set(planeRef.current, {
//               opacity: 1,
//               scale: Math.max(0.5, 1.2 - (planeProgress * 0.4)),
//               x: planeProgress * window.innerWidth * 0.5, // Move across screen
//               y: planeProgress * (window.innerHeight * 2.5), // Travel full height + more
//               rotation: planeProgress * 720, // Two full rotations
//             });

//             // Show flying text during middle of journey
//             if (planeProgress > 0.1 && planeProgress < 0.6) {
//               gsap.set(flyingTextRef.current, {
//                 opacity: Math.sin(planeProgress * Math.PI), // Smooth fade in/out
//                 y: -20 + (planeProgress * 60),
//               });
//             } else {
//               gsap.set(flyingTextRef.current, { opacity: 0 });
//             }
//           } else {
//             // Show static plane in text
//             gsap.set("#static-plane", { opacity: 1 });
//             gsap.set(planeRef.current, { opacity: 0 });
//             gsap.set(flyingTextRef.current, { opacity: 0 });
//           }
//         },
//       });

//       // Pin only the hero section briefly
//       ScrollTrigger.create({
//         trigger: heroRef.current,
//         start: "top top",
//         end: "bottom+=100% top", // Less pinning, more natural scroll
//         pin: true,
//         pinSpacing: false, // Don't add extra space
//       });
//     }
//   }, [isLoading]);

//   return (
//     <>
//       {/* Loading Screen */}
//       {isLoading && (
//         <div className="flex items-center justify-center fixed inset-0 z-[100] bg-violet-50">
//           <div className="three-body">
//             <div className="w-3 h-3 rounded-full bg-violet-500 animate-pulse mx-1"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-600 animate-pulse mx-1 animation-delay-200"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-700 animate-pulse mx-1 animation-delay-400"></div>
//           </div>
//         </div>
//       )}

//       <div
//         ref={heroRef}
//         className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100"
//       >
//         {/* Central "DreamDesk" Heading */}
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 overflow-hidden">
//           <h1
//             ref={headingRef}
//             className="text-6xl md:text-8xl lg:text-[15rem] font-bold text-gray-800 flex items-center justify-center tracking-tight"
//           >
//             DRE
//             <span className="inline-block mx-2 relative">
//               {/* Static plane in the text (will fade out when flying plane appears) */}
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 viewBox="0 0 100 100"
//                 width="200"
//                 height="300"
//                 role="img"
//                 aria-label="Red paper plane"
//                 className="transition-opacity duration-500"
//                 id="static-plane"
//               >
//                 <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//                 <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//                 <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//                 <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//               </svg>
//             </span>
//             MDESK
//           </h1>
//         </div>

//         {/* Flying Plane - positioned at center initially */}
//         <div
//           ref={planeRef}
//           className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             viewBox="0 0 100 100"
//             width="100"
//             height="100"
//             role="img"
//             aria-label="Flying red paper plane"
//             className="drop-shadow-lg"
//           >
//             <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//             <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//             <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//             <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//           </svg>

//           {/* Flying Text */}
//           <div
//             ref={flyingTextRef}
//             className="absolute -top-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
//           >
//             <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-700 shadow-lg border border-white/20">
//               ✈️ Flying to your dreams...
//             </span>
//           </div>
//         </div>

//         {/* The 7 educational images */}
//         {imageData.map((image, i) => (
//           <img
//             key={image.id}
//             ref={(el) => (imageRefs.current[i] = el)}
//             src={getImageSrc(i)}
//             alt={`Educational ${i + 1}`}
//             className={`absolute object-cover rounded-lg shadow-lg ${image.className}`}
//             onLoad={handleImageLoad}
//             onError={handleImageLoad}
//           />
//         ))}

//         {/* Bottom text */}
//         <h4 className="absolute bottom-8 left-1/2 -translate-x-1/2 text-base font-light text-gray-600 z-50 bg-white/70 backdrop-blur-sm px-6 py-2 rounded-full">
//           ✨ Unleash the new reality
//         </h4>
//       </div>

//       {/* Spacer section */}
//       <div className="h-screen bg-gradient-to-b from-gray-900 to-black">
//         <div className="flex items-center justify-center h-full">
//           <h2 className="text-white text-5xl text-center font-light">
//             Your Dreams Take Flight Here
//             <div className="mt-4 text-lg text-gray-400 font-normal">
//               Continue scrolling to explore more
//             </div>
//           </h2>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Hero;

// import React, { useEffect, useRef, useState } from "react";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/all";

// gsap.registerPlugin(ScrollTrigger);

// // --- Data for our 7 animated images ---
// const imageData = [
//   { id: 1, className: "w-[22%] right-[24%] bottom-[15%] z-[9]" },
//   { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]" },
//   { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]" },
//   { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]" },
//   { id: 5, className: "w-[25%] bottom-[40%] z-[3]" },
//   { id: 6, className: "w-[27%] right-[28%] z-[2]" },
// ];

// const Hero = () => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadedImages, setLoadedImages] = useState(0);

//   const heroRef = useRef(null);
//   const imageRefs = useRef([]);
//   const headingRef = useRef(null);
//   const planeRef = useRef(null);
//   const flyingTextRef = useRef(null);

//   const totalImages = imageData.length;

//   const getImageSrc = (index) => `/img/edu-${(index % 7) + 1}.jpg`;

//   const handleImageLoad = () => {
//     setLoadedImages((prev) => prev + 1);
//   };

//   useEffect(() => {
//     if (loadedImages >= totalImages) {
//       setIsLoading(false);
//     }
//   }, [loadedImages, totalImages]);

//   // Function to calculate position along SVG path
//   const getPathPosition = (progress) => {
//     const t = Math.max(0, Math.min(1, progress));

//     // SVG path control points (simplified bezier curve approximation)
//     const points = [
//       { x: 445.572, y: 149.453 },   // Start
//       { x: 497.402, y: -36.4302 },  // Control 1
//       { x: 1005.7, y: -47.7057 },   // Control 2
//       { x: 1167.75, y: 115.376 },   // Point 1
//       { x: 1329.8, y: 278.457 },    // Control 3
//       { x: -94.1691, y: 330.837 },  // Control 4
//       { x: 283.522, y: 577.846 },   // Point 2
//       { x: 661.213, y: 824.856 },   // Control 5
//       { x: 1456.63, y: 687.379 },   // Control 6
//       { x: 1298.1, y: 930.784 },    // Point 3
//       { x: 1139.57, y: 1174.19 },   // Control 7
//       { x: -301.269, y: 1371.35 },  // Control 8
//       { x: 58.0602, y: 1651.26 },   // Point 4
//       { x: 417.39, y: 1931.18 },    // Control 9
//       { x: 1449.58, y: 2011.51 },   // Control 10
//       { x: 1167.75, y: 2052.88 },   // Point 5
//       { x: 885.927, y: 2094.26 },   // Control 11
//       { x: 732.331, y: 2151.71 },   // Control 12
//       { x: 737.968, y: 2147.81 }    // End
//     ];

//     // Simplified path calculation - divide into segments
//     let x, y;

//     if (t <= 0.16) {
//       // Segment 1: Start to Point 1
//       const localT = t / 0.16;
//       x = 445.572 + (1167.75 - 445.572) * localT;
//       y = 149.453 + (115.376 - 149.453) * localT +
//           Math.sin(localT * Math.PI) * 100; // Add curve
//     } else if (t <= 0.32) {
//       // Segment 2: Point 1 to Point 2
//       const localT = (t - 0.16) / 0.16;
//       x = 1167.75 + (283.522 - 1167.75) * localT;
//       y = 115.376 + (577.846 - 115.376) * localT +
//           Math.sin(localT * Math.PI) * 150; // Add curve
//     } else if (t <= 0.48) {
//       // Segment 3: Point 2 to Point 3
//       const localT = (t - 0.32) / 0.16;
//       x = 283.522 + (1298.1 - 283.522) * localT;
//       y = 577.846 + (930.784 - 577.846) * localT +
//           Math.cos(localT * Math.PI) * 120; // Add curve
//     } else if (t <= 0.64) {
//       // Segment 4: Point 3 to Point 4
//       const localT = (t - 0.48) / 0.16;
//       x = 1298.1 + (58.0602 - 1298.1) * localT;
//       y = 930.784 + (1651.26 - 930.784) * localT +
//           Math.sin(localT * Math.PI * 1.5) * 200; // Add curve
//     } else if (t <= 0.8) {
//       // Segment 5: Point 4 to Point 5
//       const localT = (t - 0.64) / 0.16;
//       x = 58.0602 + (1167.75 - 58.0602) * localT;
//       y = 1651.26 + (2052.88 - 1651.26) * localT +
//           Math.cos(localT * Math.PI) * 100; // Add curve
//     } else {
//       // Segment 6: Point 5 to End
//       const localT = (t - 0.8) / 0.2;
//       x = 1167.75 + (737.968 - 1167.75) * localT;
//       y = 2052.88 + (2147.81 - 2052.88) * localT +
//           Math.sin(localT * Math.PI * 2) * 50; // Add curve
//     }

//     return { x, y };
//   };

//   useGSAP(() => {
//     if (!isLoading) {
//       const tl = gsap.timeline();

//       // Animate heading
//       tl.from(headingRef.current, {
//         y: "100%",
//         duration: 0.8,
//         ease: "power3.out",
//         delay: 0.2,
//       });

//       // Animate images from center outwards
//       tl.from(
//         imageRefs.current,
//         {
//           scale: 0,
//           opacity: 0,
//           duration: 1.2,
//           ease: "power3.out",
//           stagger: 0.1,
//         },
//         "-=0.5"
//       );

//       // Set initial position for flying plane (hidden at center)
//       gsap.set(planeRef.current, {
//         x: 0,
//         y: 0,
//         scale: 0,
//         opacity: 0,
//         transformOrigin: "center center",
//       });

//       // Set initial position for flying text (hidden)
//       gsap.set(flyingTextRef.current, {
//         opacity: 0,
//         y: -20,
//       });

//       // Scroll-based animation for images (KEEPING ORIGINAL TIMING)
//       gsap.to(imageRefs.current, {
//         x: (i) => (imageData[i].className.includes("left") ? "-150%" : "150%"),
//         y: (i) => (imageData[i].className.includes("top") ? "-150%" : "150%"),
//         ease: "power1.inOut",
//         scrollTrigger: {
//           trigger: heroRef.current,
//           start: "top top",
//           end: "bottom+=50% top", // KEEPING ORIGINAL SHORTER DURATION
//           scrub: 2,
//         },
//       });

//       // Flying plane animation with SVG path - KEEPING ORIGINAL TIMING
//       ScrollTrigger.create({
//         trigger: document.body, // Use body as trigger for full page scroll
//         start: "top top",
//         end: "bottom bottom", // Full page scroll
//         scrub: 1,
//         onUpdate: (self) => {
//           const progress = self.progress;

//           if (progress > 0.05) { // Start plane animation after a bit of scroll
//             // Hide static plane in text
//             gsap.set("#static-plane", { opacity: 0 });

//             // Calculate plane position based on full page scroll
//             const planeProgress = Math.max(0, (progress - 0.05) / 0.95); // Normalize to 0-1

//             // Get position from SVG path
//             const pathPos = getPathPosition(planeProgress);

//             // Scale the path to fit viewport (start from text position)
//             const viewportWidth = window.innerWidth;
//             const viewportHeight = window.innerHeight;
//             const pathWidth = 1320;  // Original SVG width
//             const pathHeight = 2149; // Original SVG height

//             // Scale factors
//             const scaleX = (viewportWidth * 0.8) / pathWidth;
//             const scaleY = (viewportHeight * 1.8) / pathHeight;

//             // Offset from text plane position (center of screen)
//             const offsetX = (pathPos.x - 445.572) * scaleX; // Relative to path start
//             const offsetY = (pathPos.y - 149.453) * scaleY; // Relative to path start

//             // Calculate rotation based on path direction
//             let rotation = 0;
//             if (planeProgress < 0.99) {
//               const nextProgress = Math.min(1, planeProgress + 0.02);
//               const currentPos = getPathPosition(planeProgress);
//               const nextPos = getPathPosition(nextProgress);

//               const deltaX = (nextPos.x - currentPos.x) * scaleX;
//               const deltaY = (nextPos.y - currentPos.y) * scaleY;
//               rotation = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
//             }

//             // Show and animate flying plane along SVG path
//             gsap.set(planeRef.current, {
//               opacity: 1,
//               scale: Math.max(0.5, 1.2 - (planeProgress * 0.4)),
//               x: offsetX, // Follow SVG path X
//               y: offsetY, // Follow SVG path Y
//               rotation: rotation, // Dynamic rotation based on path direction
//             });

//             // Show flying text during middle of journey (KEEPING ORIGINAL)
//             if (planeProgress > 0.1 && planeProgress < 0.6) {
//               gsap.set(flyingTextRef.current, {
//                 opacity: Math.sin(planeProgress * Math.PI), // Smooth fade in/out
//                 y: -20 + (planeProgress * 60),
//                 x: offsetX * 0.1, // Slight offset from plane
//               });
//             } else {
//               gsap.set(flyingTextRef.current, { opacity: 0 });
//             }
//           } else {
//             // Show static plane in text
//             gsap.set("#static-plane", { opacity: 1 });
//             gsap.set(planeRef.current, { opacity: 0 });
//             gsap.set(flyingTextRef.current, { opacity: 0 });
//           }
//         },
//       });

//       // Pin only the hero section briefly (KEEPING ORIGINAL)
//       ScrollTrigger.create({
//         trigger: heroRef.current,
//         start: "top top",
//         end: "bottom+=100% top", // Less pinning, more natural scroll
//         pin: true,
//         pinSpacing: false, // Don't add extra space
//       });
//     }
//   }, [isLoading]);

//   return (
//     <>
//       {/* Loading Screen */}
//       {isLoading && (
//         <div className="flex items-center justify-center fixed inset-0 z-[100] bg-violet-50">
//           <div className="three-body">
//             <div className="w-3 h-3 rounded-full bg-violet-500 animate-pulse mx-1"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-600 animate-pulse mx-1 animation-delay-200"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-700 animate-pulse mx-1 animation-delay-400"></div>
//           </div>
//         </div>
//       )}

//       {/* Hidden SVG for path reference */}
//       <svg className="absolute opacity-0 pointer-events-none" width="0" height="0">
//         <path
//           id="flight-path"
//           d="M445.572 149.453C497.402 -36.4302 1005.7 -47.7057 1167.75 115.376C1329.8 278.457 -94.1691 330.837 283.522 577.846C661.213 824.856 1456.63 687.379 1298.1 930.784C1139.57 1174.19 -301.269 1371.35 58.0602 1651.26C417.39 1931.18 1449.58 2011.51 1167.75 2052.88C885.927 2094.26 732.331 2151.71 737.968 2147.81"
//           stroke="transparent"
//           fill="none"
//         />
//       </svg>

//       <div
//         ref={heroRef}
//         className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100"
//       >
//         {/* Central "DreamDesk" Heading */}
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 overflow-hidden">
//           <h1
//             ref={headingRef}
//             className="text-6xl md:text-8xl lg:text-[15rem] font-bold text-gray-800 flex items-center justify-center tracking-tight"
//           >
//             DRE
//             <span className="inline-block mx-2 relative">
//               {/* Static plane in the text (will fade out when flying plane appears) */}
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 viewBox="0 0 100 100"
//                 width="200"
//                 height="300"
//                 role="img"
//                 aria-label="Red paper plane"
//                 className="transition-opacity duration-500"
//                 id="static-plane"
//               >
//                 <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//                 <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//                 <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//                 <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//               </svg>
//             </span>
//             MDESK
//           </h1>
//         </div>

//         {/* Flying Plane - positioned at center initially */}
//         <div
//           ref={planeRef}
//           className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             viewBox="0 0 100 100"
//             width="200"
//             height="300"
//             role="img"
//             aria-label="Flying red paper plane"
//             className="drop-shadow-lg"
//           >
//             <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//             <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//             <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//             <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//           </svg>

//           {/* Flying Text */}
//           <div
//             ref={flyingTextRef}
//             className="absolute -top-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
//           >
//             <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-700 shadow-lg border border-white/20">
//               ✈️ Flying to your dreams...
//             </span>
//           </div>
//         </div>

//         {/* The 7 educational images */}
//         {imageData.map((image, i) => (
//           <img
//             key={image.id}
//             ref={(el) => (imageRefs.current[i] = el)}
//             src={getImageSrc(i)}
//             alt={`Educational ${i + 1}`}
//             className={`absolute object-cover rounded-lg shadow-lg ${image.className}`}
//             onLoad={handleImageLoad}
//             onError={handleImageLoad}
//           />
//         ))}

//         {/* Bottom text */}
//         <h4 className="absolute bottom-8 left-1/2 -translate-x-1/2 text-base font-light text-gray-600 z-50 bg-white/70 backdrop-blur-sm px-6 py-2 rounded-full">
//           ✨ Unleash the new reality
//         </h4>
//       </div>

//       {/* Spacer section */}
//       <div className="h-screen bg-gradient-to-b from-gray-900 to-black">
//         <div className="flex items-center justify-center h-full">
//           <h2 className="text-white text-5xl text-center font-light">
//             Your Dreams Take Flight Here
//             <div className="mt-4 text-lg text-gray-400 font-normal">
//               Continue scrolling to explore more
//             </div>
//           </h2>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Hero;

// import React, { useEffect, useRef, useState } from "react";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/all";

// gsap.registerPlugin(ScrollTrigger);

// // --- Data for our 7 animated images ---
// const imageData = [
//   { id: 1, className: "w-[22%] right-[24%] bottom-[15%] z-[9]" },
//   { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]" },
//   { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]" },
//   { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]" },
//   { id: 5, className: "w-[25%] bottom-[40%] z-[3]" },
//   { id: 6, className: "w-[27%] right-[28%] z-[2]" },
// ];

// const Hero = () => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadedImages, setLoadedImages] = useState(0);

//   const heroRef = useRef(null);
//   const imageRefs = useRef([]);
//   const headingRef = useRef(null);
//   const planeRef = useRef(null);
//   const flyingTextRef = useRef(null);

//   const totalImages = imageData.length;

//   const getImageSrc = (index) => `/img/edu-${(index % 6) + 1}.jpg`;

//   const handleImageLoad = () => {
//     setLoadedImages((prev) => prev + 1);
//   };

//   useEffect(() => {
//     if (loadedImages >= totalImages) {
//       setIsLoading(false);
//     }
//   }, [loadedImages, totalImages]);

//   // Function to calculate position along SVG path
//   const getPathPosition = (progress) => {
//     const t = Math.max(0, Math.min(1, progress));

//     // SVG path control points (simplified bezier curve approximation)
//     const points = [
//       { x: 445.572, y: 149.453 },   // Start
//       { x: 497.402, y: -36.4302 },  // Control 1
//       { x: 1005.7, y: -47.7057 },   // Control 2
//       { x: 1167.75, y: 115.376 },   // Point 1
//       { x: 1329.8, y: 278.457 },    // Control 3
//       { x: -94.1691, y: 330.837 },  // Control 4
//       { x: 283.522, y: 577.846 },   // Point 2
//       { x: 661.213, y: 824.856 },   // Control 5
//       { x: 1456.63, y: 687.379 },   // Control 6
//       { x: 1298.1, y: 930.784 },    // Point 3
//       { x: 1139.57, y: 1174.19 },   // Control 7
//       { x: -301.269, y: 1371.35 },  // Control 8
//       { x: 58.0602, y: 1651.26 },   // Point 4
//       { x: 417.39, y: 1931.18 },    // Control 9
//       { x: 1449.58, y: 2011.51 },   // Control 10
//       { x: 1167.75, y: 2052.88 },   // Point 5
//       { x: 885.927, y: 2094.26 },   // Control 11
//       { x: 732.331, y: 2151.71 },   // Control 12
//       { x: 737.968, y: 2147.81 }    // End
//     ];

//     // Simplified path calculation - divide into segments
//     let x, y;

//     if (t <= 0.16) {
//       // Segment 1: Start to Point 1
//       const localT = t / 0.16;
//       x = 445.572 + (1167.75 - 445.572) * localT;
//       y = 149.453 + (115.376 - 149.453) * localT +
//           Math.sin(localT * Math.PI) * 100; // Add curve
//     } else if (t <= 0.32) {
//       // Segment 2: Point 1 to Point 2
//       const localT = (t - 0.16) / 0.16;
//       x = 1167.75 + (283.522 - 1167.75) * localT;
//       y = 115.376 + (577.846 - 115.376) * localT +
//           Math.sin(localT * Math.PI) * 150; // Add curve
//     } else if (t <= 0.48) {
//       // Segment 3: Point 2 to Point 3
//       const localT = (t - 0.32) / 0.16;
//       x = 283.522 + (1298.1 - 283.522) * localT;
//       y = 577.846 + (930.784 - 577.846) * localT +
//           Math.cos(localT * Math.PI) * 120; // Add curve
//     } else if (t <= 0.64) {
//       // Segment 4: Point 3 to Point 4
//       const localT = (t - 0.48) / 0.16;
//       x = 1298.1 + (58.0602 - 1298.1) * localT;
//       y = 930.784 + (1651.26 - 930.784) * localT +
//           Math.sin(localT * Math.PI * 1.5) * 200; // Add curve
//     } else if (t <= 0.8) {
//       // Segment 5: Point 4 to Point 5
//       const localT = (t - 0.64) / 0.16;
//       x = 58.0602 + (1167.75 - 58.0602) * localT;
//       y = 1651.26 + (2052.88 - 1651.26) * localT +
//           Math.cos(localT * Math.PI) * 100; // Add curve
//     } else {
//       // Segment 6: Point 5 to End
//       const localT = (t - 0.8) / 0.2;
//       x = 1167.75 + (737.968 - 1167.75) * localT;
//       y = 2052.88 + (2147.81 - 2052.88) * localT +
//           Math.sin(localT * Math.PI * 2) * 50; // Add curve
//     }

//     return { x, y };
//   };

//   useGSAP(() => {
//     if (!isLoading) {
//       const tl = gsap.timeline();

//       // Animate heading
//       tl.from(headingRef.current, {
//         y: "100%",
//         duration: 0.8,
//         ease: "power3.out",
//         delay: 0.2,
//       });

//       // Animate images from center outwards
//       tl.from(
//         imageRefs.current,
//         {
//           scale: 0,
//           opacity: 0,
//           duration: 1.2,
//           ease: "power3.out",
//           stagger: 0.1,
//         },
//         "-=0.5"
//       );

//       // Set initial position for flying plane (hidden at center)
//       gsap.set(planeRef.current, {
//         x: 0,
//         y: 0,
//         scale: 0,
//         opacity: 0,
//         transformOrigin: "center center",
//       });

//       // Set initial position for flying text (hidden)
//       gsap.set(flyingTextRef.current, {
//         opacity: 0,
//         y: -20,
//       });

//       // Scroll-based animation for images
//       gsap.to(imageRefs.current, {
//         x: (i) => (imageData[i].className.includes("left") ? "-150%" : "150%"),
//         y: (i) => (imageData[i].className.includes("top") ? "-150%" : "150%"),
//         ease: "power1.inOut",
//         scrollTrigger: {
//           trigger: heroRef.current,
//           start: "top top",
//           end: "bottom+=50% top",
//           scrub: 2,
//         },
//       });

//       // Flying plane animation with SVG path - tied to document scroll
//       ScrollTrigger.create({
//         trigger: document.body,
//         start: "top top",
//         end: "bottom bottom",
//         scrub: 1,
//         onUpdate: (self) => {
//           const progress = self.progress;

//           if (progress > 0.05) {
//             // Hide static plane in text
//             gsap.set("#static-plane", { opacity: 0 });

//             // Calculate plane position based on full page scroll
//             const planeProgress = Math.max(0, (progress - 0.05) / 0.95);

//             // Get position from SVG path
//             const pathPos = getPathPosition(planeProgress);

//             // Scale the path to fit viewport
//             const viewportWidth = window.innerWidth;
//             const viewportHeight = window.innerHeight;
//             const pathWidth = 1320;
//             const pathHeight = 2149;

//             // Scale factors
//             const scaleX = (viewportWidth * 0.8) / pathWidth;
//             const scaleY = (viewportHeight * 1.8) / pathHeight;

//             // Offset from text plane position
//             const offsetX = (pathPos.x - 445.572) * scaleX;
//             const offsetY = (pathPos.y - 149.453) * scaleY;

//             // Calculate rotation based on path direction
//             let rotation = 0;
//             if (planeProgress < 0.99) {
//               const nextProgress = Math.min(1, planeProgress + 0.02);
//               const currentPos = getPathPosition(planeProgress);
//               const nextPos = getPathPosition(nextProgress);

//               const deltaX = (nextPos.x - currentPos.x) * scaleX;
//               const deltaY = (nextPos.y - currentPos.y) * scaleY;
//               rotation = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
//             }

//             // Show and animate flying plane along SVG path
//             gsap.set(planeRef.current, {
//               opacity: 1,
//               scale: Math.max(0.5, 1.2 - (planeProgress * 0.4)),
//               x: offsetX,
//               y: offsetY,
//               rotation: rotation,
//             });

//             // Show flying text during middle of journey
//             if (planeProgress > 0.1 && planeProgress < 0.6) {
//               gsap.set(flyingTextRef.current, {
//                 opacity: Math.sin(planeProgress * Math.PI),
//                 y: -20 + (planeProgress * 60),
//                 x: offsetX * 0.1,
//               });
//             } else {
//               gsap.set(flyingTextRef.current, { opacity: 0 });
//             }
//           } else {
//             // Show static plane in text
//             gsap.set("#static-plane", { opacity: 1 });
//             gsap.set(planeRef.current, { opacity: 0 });
//             gsap.set(flyingTextRef.current, { opacity: 0 });
//           }
//         },
//       });

//       // Pin hero section briefly
//       ScrollTrigger.create({
//         trigger: heroRef.current,
//         start: "top top",
//         end: "bottom+=100% top",
//         pin: true,
//         pinSpacing: false,
//       });
//     }
//   }, [isLoading]);

//   return (
//     <>
//       {/* Loading Screen */}
//       {isLoading && (
//         <div className="flex items-center justify-center fixed inset-0 z-[100] bg-violet-50">
//           <div className="flex space-x-2">
//             <div className="w-3 h-3 rounded-full bg-violet-500 animate-pulse"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-600 animate-pulse delay-200"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-700 animate-pulse delay-400"></div>
//           </div>
//         </div>
//       )}

//       {/* Hidden SVG for path reference */}
//       <svg className="absolute opacity-0 pointer-events-none" width="0" height="0">
//         <path
//           id="flight-path"
//           d="M445.572 149.453C497.402 -36.4302 1005.7 -47.7057 1167.75 115.376C1329.8 278.457 -94.1691 330.837 283.522 577.846C661.213 824.856 1456.63 687.379 1298.1 930.784C1139.57 1174.19 -301.269 1371.35 58.0602 1651.26C417.39 1931.18 1449.58 2011.51 1167.75 2052.88C885.927 2094.26 732.331 2151.71 737.968 2147.81"
//           stroke="transparent"
//           fill="none"
//         />
//       </svg>

//       <div
//         ref={heroRef}
//         className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100"
//       >
//         {/* Central "DreamDesk" Heading */}
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 overflow-hidden">
//           <h1
//             ref={headingRef}
//             className="text-6xl md:text-8xl lg:text-[15rem] font-bold text-gray-800 flex items-center justify-center tracking-tight"
//           >
//             DRE
//             <span className="inline-block mx-2 relative">
//               {/* Static plane in the text */}
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 viewBox="0 0 100 100"
//                 width="200"
//                 height="300"
//                 role="img"
//                 aria-label="Red paper plane"
//                 className="transition-opacity duration-500"
//                 id="static-plane"
//               >
//                 <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//                 <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//                 <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//                 <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//               </svg>
//             </span>
//             MDESK
//           </h1>
//         </div>

//         {/* Flying Plane - positioned at center initially */}
//         <div
//           ref={planeRef}
//           className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none z-55"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             viewBox="0 0 100 100"
//             width="200"
//             height="300"
//             role="img"
//             aria-label="Flying red paper plane"
//             className="drop-shadow-lg"
//           >
//             <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//             <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//             <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//             <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//           </svg>

//           {/* Flying Text */}
//           <div
//             ref={flyingTextRef}
//             className="absolute -top-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
//           >
//             <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-700 shadow-lg border border-white/20">
//               ✈️ Flying to your dreams...
//             </span>
//           </div>
//         </div>

//         {/* The 7 educational images */}
//         {/* {imageData.map((image, i) => (
//           <div
//             key={image.id}
//             ref={(el) => (imageRefs.current[i] = el)}
//             className={`absolute rounded-lg shadow-lg bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold text-xl ${image.className}`}
//             style={{ aspectRatio: '4/3' }}
//             onLoad={handleImageLoad}
//           >
//             Edu {i + 1}
//           </div>
//         ))} */}

//          {imageData.map((image, i) => (
//           <img
//             key={image.id}
//             ref={(el) => (imageRefs.current[i] = el)}
//             src={getImageSrc(i)}
//             alt={`Educational ${i + 1}`}
//             className={`absolute object-cover rounded-lg shadow-lg ${image.className}`}
//             onLoad={handleImageLoad}
//             onError={handleImageLoad}
//           />
//         ))}

//         {/* Bottom text */}
//         <h4 className="absolute bottom-8 left-1/2 -translate-x-1/2 text-base font-light text-gray-600 z-50 bg-white/70 backdrop-blur-sm px-6 py-2 rounded-full">
//           ✨ Unleash the new reality
//         </h4>
//       </div>

//       {/* Section 2 - Dreams Take Flight */}
//       <div className="h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-white text-5xl font-light mb-4">
//             Your Dreams Take Flight Here
//           </h2>
//           <p className="text-lg text-gray-400 font-normal">
//             Continue scrolling to explore more
//           </p>
//         </div>
//       </div>

//       {/* Section 3 - Features */}
//       <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 py-20">
//         <div className="container mx-auto px-8">
//           <h2 className="text-6xl font-bold text-white text-center mb-16">
//             Discover Amazing Features
//           </h2>

//         </div>
//       </div>

//       {/* Section 4 - Journey */}
//       <div className="min-h-screen bg-gradient-to-br from-teal-900 via-cyan-900 to-blue-900 py-20">
//         <div className="container mx-auto px-8">
//           <h2 className="text-6xl font-bold text-white text-center mb-16">
//             Your Learning Journey
//           </h2>
//           <div className="max-w-4xl mx-auto">
//             {[
//               { step: "01", title: "Start Your Adventure", desc: "Begin with personalized assessments to understand your learning style and goals." },
//               { step: "02", title: "Follow Your Path", desc: "Navigate through carefully crafted learning modules designed just for you." },
//               { step: "03", title: "Achieve Greatness", desc: "Unlock achievements, build skills, and transform your dreams into reality." }
//             ].map((item, index) => (
//               <div key={index} className="flex items-center mb-16 group">
//                 <div className="bg-gradient-to-r from-pink-500 to-violet-500 text-white text-3xl font-bold w-20 h-20 rounded-full flex items-center justify-center mr-8 group-hover:scale-110 transition-transform duration-300">
//                   {item.step}
//                 </div>
//                 <div className="flex-1">
//                   <h3 className="text-3xl font-bold text-white mb-4">{item.title}</h3>
//                   <p className="text-gray-300 text-xl leading-relaxed">{item.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Section 5 - Call to Action */}
//       <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-pink-900 flex items-center justify-center">
//         <div className="text-center max-w-4xl mx-auto px-8">
//           <h2 className="text-7xl font-bold text-white mb-8">
//             Ready to Soar?
//           </h2>
//           <p className="text-2xl text-gray-300 mb-12 leading-relaxed">
//             Join thousands of learners who have transformed their lives with DreamDesk.
//             Your journey to success starts with a single scroll.
//           </p>
//           <div className="space-y-6">
//             <button className="bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600 text-white text-xl font-bold py-4 px-12 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl">
//               Start Your Journey Now
//             </button>
//             <div className="text-gray-400 text-lg">
//               ✨ Free trial • No credit card required
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Final Section - Contact/Footer */}
//       <div className="h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-5xl font-bold text-white mb-8">
//             Thank You for Flying with Us
//           </h2>
//           <p className="text-xl text-gray-400 mb-8">
//             The plane has completed its journey. Your adventure begins now.
//           </p>
//           <div className="text-8xl mb-8">🛬</div>
//           <div className="text-gray-500">
//             © 2025 DreamDesk. All rights reserved.
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Hero;

// import React, { useEffect, useRef, useState } from "react";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/all";

// gsap.registerPlugin(ScrollTrigger);

// // --- Data for our 7 animated images ---
// const imageData = [
//   { id: 1, className: "w-[22%] right-[24%] bottom-[15%] z-[9]" },
//   { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]" },
//   { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]" },
//   { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]" },
//   { id: 5, className: "w-[25%] bottom-[40%] z-[3]" },
//   { id: 6, className: "w-[27%] right-[28%] z-[2]" },
// ];

// // --- Data for the flying journey text ---
// const journeyData = [
//   { text: "Unleash Your Potential ✨", progress: 2, side: 'right' },
//   { text: "Discover New Ideas 💡", progress: 0.35, side: 'left' },
//   { text: "Build Your Skills 🛠️", progress: 0.5, side: 'right' },
//   { text: "Achieve Greatness 🏆", progress: 0.65, side: 'left' },
//   { text: "The Future is Yours 🚀", progress: 0.8, side: 'right' },
// ];

// const Hero = () => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadedImages, setLoadedImages] = useState(0);

//   const heroRef = useRef(null);
//   const imageRefs = useRef([]);
//   const headingRef = useRef(null);
//   const planeRef = useRef(null);
//   const flyingTextRef = useRef(null);
//   const journeyTextRefs = useRef([]);

//   const totalImages = imageData.length;

//   const getImageSrc = (index) => `/img/edu-${(index % 6) + 1}.jpg`;

//   const handleImageLoad = () => {
//     setLoadedImages((prev) => prev + 1);
//   };

//   useEffect(() => {
//     if (loadedImages >= totalImages) {
//       setIsLoading(false);
//     }
//   }, [loadedImages, totalImages]);

//   // Function to calculate position along SVG path (unchanged)
//   const getPathPosition = (progress) => {
//     const t = Math.max(0, Math.min(1, progress));
//     let x, y;
//     if (t <= 0.16) {
//       const localT = t / 0.16;
//       x = 445.572 + (1167.75 - 445.572) * localT;
//       y = 149.453 + (115.376 - 149.453) * localT + Math.sin(localT * Math.PI) * 100;
//     } else if (t <= 0.32) {
//       const localT = (t - 0.16) / 0.16;
//       x = 1167.75 + (283.522 - 1167.75) * localT;
//       y = 115.376 + (577.846 - 115.376) * localT + Math.sin(localT * Math.PI) * 150;
//     } else if (t <= 0.48) {
//       const localT = (t - 0.32) / 0.16;
//       x = 283.522 + (1298.1 - 283.522) * localT;
//       y = 577.846 + (930.784 - 577.846) * localT + Math.cos(localT * Math.PI) * 120;
//     } else if (t <= 0.64) {
//       const localT = (t - 0.48) / 0.16;
//       x = 1298.1 + (58.0602 - 1298.1) * localT;
//       y = 930.784 + (1651.26 - 930.784) * localT + Math.sin(localT * Math.PI * 1.5) * 200;
//     } else if (t <= 0.8) {
//       const localT = (t - 0.64) / 0.16;
//       x = 58.0602 + (1167.75 - 58.0602) * localT;
//       y = 1651.26 + (2052.88 - 1651.26) * localT + Math.cos(localT * Math.PI) * 100;
//     } else {
//       const localT = (t - 0.8) / 0.2;
//       x = 1167.75 + (737.968 - 1167.75) * localT;
//       y = 2052.88 + (2147.81 - 2052.88) * localT + Math.sin(localT * Math.PI * 2) * 50;
//     }
//     return { x, y };
//   };

//   useGSAP(() => {
//     if (!isLoading) {
//       const tl = gsap.timeline();
//       tl.from(headingRef.current, { y: "100%", duration: 0.8, ease: "power3.out", delay: 0.2 });
//       tl.from(imageRefs.current, { scale: 0, opacity: 0, duration: 1.2, ease: "power3.out", stagger: 0.1, }, "-=0.5");

//       gsap.set(planeRef.current, { x: 0, y: 0, scale: 0, opacity: 0, transformOrigin: "center center" });
//       gsap.set(flyingTextRef.current, { opacity: 0, y: -20 });
//       gsap.set(journeyTextRefs.current, { opacity: 0, scale: 0.8 });

//       gsap.to(imageRefs.current, {
//         x: (i) => (imageData[i].className.includes("left") ? "-150%" : "150%"),
//         y: (i) => (imageData[i].className.includes("top") ? "-150%" : "150%"),
//         ease: "power1.inOut",
//         scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom+=50% top", scrub: 2, },
//       });

//       ScrollTrigger.create({
//         trigger: document.body,
//         start: "top top",
//         end: "bottom bottom",
//         scrub: 1,
//         onUpdate: (self) => {
//           const progress = self.progress;
//           const planeProgress = Math.max(0, (progress - 0.05) / 0.95);

//           const pathWidth = 1320;
//           const pathHeight = 2149;

//           // Scale factors for positioning on screen
//           const scaleX = (window.innerWidth * 0.8) / pathWidth;

//           // --- KEY CHANGE HERE ---
//           // Reduced vertical scale from 1.8 to 0.8. This constrains the plane's
//           // vertical travel to 80% of the viewport height, keeping it visible.
//           const scaleY = (window.innerHeight * 0.8) / pathHeight;

//           if (progress > 0.05) {
//             gsap.set("#static-plane", { opacity: 0 });

//             const pathPos = getPathPosition(planeProgress);
//             const offsetX = (pathPos.x - 445.572) * scaleX;
//             const offsetY = (pathPos.y - 149.453) * scaleY;

//             let rotation = 0;
//             if (planeProgress < 0.99) {
//               const nextPos = getPathPosition(Math.min(1, planeProgress + 0.01));
//               const deltaX = (nextPos.x - pathPos.x) * scaleX;
//               const deltaY = (nextPos.y - pathPos.y) * scaleY;
//               rotation = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
//             }

//             gsap.set(planeRef.current, { opacity: 1, scale: Math.max(0.5, 1.2 - (planeProgress * 0.4)), x: offsetX, y: offsetY, rotation: rotation });

//             if (planeProgress > 0.1 && planeProgress < 0.6) {
//               gsap.set(flyingTextRef.current, { opacity: Math.sin(planeProgress * Math.PI), y: -20 + (planeProgress * 60), x: offsetX * 0.1 });
//             } else {
//               gsap.set(flyingTextRef.current, { opacity: 0 });
//             }
//           } else {
//             gsap.set("#static-plane", { opacity: 1 });
//             gsap.set(planeRef.current, { opacity: 0 });
//             gsap.set(flyingTextRef.current, { opacity: 0 });
//           }

//           journeyData.forEach((item, i) => {
//             const textEl = journeyTextRefs.current[i];
//             if (!textEl) return;
//             const visibilityRange = 0.04;
//             const distance = Math.abs(progress - item.progress);
//             let opacity = 0;
//             if (distance < visibilityRange) {
//               opacity = 1 - (distance / visibilityRange);
//               const textPathPos = getPathPosition(item.progress);
//               const x = (textPathPos.x - 445.572) * scaleX;
//               const y = (textPathPos.y - 149.453) * scaleY; // This now uses the corrected scaleY
//               const sideOffset = window.innerWidth > 768 ? 200 : 120;
//               const offsetX = item.side === 'right' ? sideOffset : -sideOffset;
//               gsap.to(textEl, { opacity: opacity, x: x + offsetX, y: y, scale: 0.8 + opacity * 0.2, duration: 0.3, ease: "power2.out", });
//             } else {
//               gsap.to(textEl, { opacity: 0, duration: 0.3 });
//             }
//           });
//         },
//       });

//       ScrollTrigger.create({ trigger: heroRef.current, start: "top top", end: "bottom+=100% top", pin: true, pinSpacing: false, });
//     }
//   }, [isLoading]);

//   return (
//     <>
//       {isLoading && (
//         <div className="flex items-center justify-center fixed inset-0 z-[1000] bg-violet-50">
//           <div className="flex space-x-2">
//             <div className="w-3 h-3 rounded-full bg-violet-500 animate-pulse"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-600 animate-pulse delay-200"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-700 animate-pulse delay-400"></div>
//           </div>
//         </div>
//       )}

//       <svg className="absolute opacity-0 pointer-events-none" width="0" height="0">
//         <path id="flight-path" d="M445.572 149.453C497.402 -36.4302 1005.7 -47.7057 1167.75 115.376C1329.8 278.457 -94.1691 330.837 283.522 577.846C661.213 824.856 1456.63 687.379 1298.1 930.784C1139.57 1174.19 -301.269 1371.35 58.0602 1651.26C417.39 1931.18 1449.58 2011.51 1167.75 2052.88C885.927 2094.26 732.331 2151.71 737.968 2147.81" stroke="transparent" fill="none" />
//       </svg>

//       <div ref={planeRef} className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999] pointer-events-none">
//         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="200" height="300" role="img" aria-label="Flying red paper plane" className="drop-shadow-lg">
//           <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//           <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//           <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//           <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//         </svg>
//         <div ref={flyingTextRef} className="absolute -top-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
//           <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-700 shadow-lg border border-white/20">
//             ✈️ Flying to your dreams...
//           </span>
//         </div>
//       </div>

//       {journeyData.map((item, i) => (
//         <div key={item.text} ref={(el) => (journeyTextRefs.current[i] = el)} className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[998] pointer-events-none ${item.side === 'left' ? 'text-right' : 'text-left'}`} style={{ transformOrigin: item.side === 'left' ? 'right center' : 'left center' }}>
//           <span className="bg-white/90 backdrop-blur-md px-5 py-3 rounded-full text-md md:text-lg font-semibold text-gray-800 shadow-xl border border-white/30">
//             {item.text}
//           </span>
//         </div>
//       ))}

//       <div ref={heroRef} className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 overflow-hidden">
//           <h1 ref={headingRef} className="text-6xl md:text-8xl lg:text-[15rem] font-bold text-gray-800 flex items-center justify-center tracking-tight">
//             DRE
//             <span className="inline-block mx-2 relative">
//               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="200" height="300" role="img" aria-label="Red paper plane" className="transition-opacity duration-500" id="static-plane">
//                 <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//                 <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//                 <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//                 <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//               </svg>
//             </span>
//             MDESK
//           </h1>
//         </div>

//         {imageData.map((image, i) => (
//           <img key={image.id} ref={(el) => (imageRefs.current[i] = el)} src={getImageSrc(i)} alt={`Educational ${i + 1}`} className={`absolute object-cover rounded-lg shadow-lg ${image.className}`} onLoad={handleImageLoad} onError={handleImageLoad}/>
//         ))}

//         {/* <h4 className="absolute bottom-8 left-1/2 -translate-x-1/2 text-base font-light text-gray-600 z-50 bg-white/70 backdrop-blur-sm px-6 py-2 rounded-full">
//           ✨ Unleash the new reality
//         </h4> */}
//       </div>

//       {/* The rest of your page sections remain unchanged */}
//       <div className="h-screen  flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-white text-5xl font-light mb-4">
//             Your Dreams Take Flight Here
//           </h2>
//           <p className="text-lg text-gray-400 font-normal">
//             Continue scrolling to explore more
//           </p>
//         </div>
//       </div>
//       <div className="min-h-screen  py-20">
//         <div className="container mx-auto px-8">
//           <h2 className="text-6xl font-bold text-white text-center mb-16">
//             Discover Amazing Features
//           </h2>
//         </div>
//       </div>
//       <div className="min-h-screen py-20">
//         <div className="container mx-auto px-8">
//           <h2 className="text-6xl font-bold text-gray-800 text-center mb-16">
//             Your Learning Journey
//           </h2>
//           <div className="max-w-4xl mx-auto">
//             {[{ step: "01", title: "Start Your Adventure", desc: "Begin with personalized assessments to understand your learning style and goals." }, { step: "02", title: "Follow Your Path", desc: "Navigate through carefully crafted learning modules designed just for you." }, { step: "03", title: "Achieve Greatness", desc: "Unlock achievements, build skills, and transform your dreams into reality." }].map((item, index) => (
//               <div key={index} className="flex items-center mb-16 group">
//                 <div className="bg-gradient-to-r from-pink-500 to-violet-500 text-white text-3xl font-bold w-20 h-20 rounded-full flex items-center justify-center mr-8 group-hover:scale-110 transition-transform duration-300">{item.step}</div>
//                 <div className="flex-1"><h3 className="text-3xl font-bold text-white mb-4">{item.title}</h3><p className="text-gray-300 text-xl leading-relaxed">{item.desc}</p></div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//       <div className="min-h-screen  flex items-center justify-center">
//         <div className="text-center max-w-4xl mx-auto px-8">
//           <h2 className="text-7xl font-bold text-white mb-8">Ready to Soar?</h2>
//           <p className="text-2xl text-gray-300 mb-12 leading-relaxed">Join thousands of learners who have transformed their lives with DreamDesk. Your journey to success starts with a single scroll.</p>
//           <div className="space-y-6">
//             <button className="bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600 text-white text-xl font-bold py-4 px-12 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl">Start Your Journey Now</button>
//             <div className="text-gray-400 text-lg">✨ Free trial • No credit card required</div>
//           </div>
//         </div>
//       </div>
//       <div className="h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-5xl font-bold text-white mb-8">Thank You for Flying with Us</h2>
//           <p className="text-xl text-gray-400 mb-8">The plane has completed its journey. Your adventure begins now.</p>
//           <div className="text-8xl mb-8">🛬</div>
//           <div className="text-gray-500">© 2025 DreamDesk. All rights reserved.</div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Hero;

// import React, { useEffect, useRef, useState } from "react";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/all";

// gsap.registerPlugin(ScrollTrigger);

// // --- Data for our 7 animated images ---
// const imageData = [
//   { id: 1, className: "w-[22%] right-[24%] bottom-[15%] z-[9]" },
//   { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]" },
//   { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]" },
//   { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]" },
//   { id: 5, className: "w-[25%] bottom-[40%] z-[3]" },
//   { id: 6, className: "w-[27%] right-[28%] z-[2]" },
// ];

// // --- Data for the flying journey text ---
// const journeyData = [
//   { text: "Unleash Your Potential ✨", progress: 0.2, side: "right" },
//   { text: "Discover New Ideas 💡", progress: 0.35, side: "left" },
//   { text: "Build Your Skills 🛠️", progress: 0.5, side: "right" },
//   { text: "Achieve Greatness 🏆", progress: 0.65, side: "left" },
//   { text: "The Future is Yours 🚀", progress: 0.8, side: "right" },
// ];

// const Hero = () => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadedImages, setLoadedImages] = useState(0);

//   const heroRef = useRef(null);
//   const imageRefs = useRef([]);
//   const headingRef = useRef(null);
//   const planeRef = useRef(null);
//   const flyingTextRef = useRef(null);
//   const journeyTextRefs = useRef([]);

//   const totalImages = imageData.length;

//   const getImageSrc = (index) => `/img/edu-${(index % 6) + 1}.jpg`;

//   const handleImageLoad = () => {
//     setLoadedImages((prev) => prev + 1);
//   };

//   useEffect(() => {
//     if (loadedImages >= totalImages) {
//       setIsLoading(false);
//     }
//   }, [loadedImages, totalImages]);

//   // Function to calculate position along SVG path (unchanged)
//   const getPathPosition = (progress) => {
//     const t = Math.max(0, Math.min(1, progress));
//     let x, y;
//     if (t <= 0.16) {
//       const localT = t / 0.16;
//       x = 445.572 + (1167.75 - 445.572) * localT;
//       y =
//         149.453 +
//         (115.376 - 149.453) * localT +
//         Math.sin(localT * Math.PI) * 100;
//     } else if (t <= 0.32) {
//       const localT = (t - 0.16) / 0.16;
//       x = 1167.75 + (283.522 - 1167.75) * localT;
//       y =
//         115.376 +
//         (577.846 - 115.376) * localT +
//         Math.sin(localT * Math.PI) * 150;
//     } else if (t <= 0.48) {
//       const localT = (t - 0.32) / 0.16;
//       x = 283.522 + (1298.1 - 283.522) * localT;
//       y =
//         577.846 +
//         (930.784 - 577.846) * localT +
//         Math.cos(localT * Math.PI) * 120;
//     } else if (t <= 0.64) {
//       const localT = (t - 0.48) / 0.16;
//       x = 1298.1 + (58.0602 - 1298.1) * localT;
//       y =
//         930.784 +
//         (1651.26 - 930.784) * localT +
//         Math.sin(localT * Math.PI * 1.5) * 200;
//     } else if (t <= 0.8) {
//       const localT = (t - 0.64) / 0.16;
//       x = 58.0602 + (1167.75 - 58.0602) * localT;
//       y =
//         1651.26 +
//         (2052.88 - 1651.26) * localT +
//         Math.cos(localT * Math.PI) * 100;
//     } else {
//       const localT = (t - 0.8) / 0.2;
//       x = 1167.75 + (737.968 - 1167.75) * localT;
//       y =
//         2052.88 +
//         (2147.81 - 2052.88) * localT +
//         Math.sin(localT * Math.PI * 2) * 50;
//     }
//     return { x, y };
//   };

//   useGSAP(() => {
//     if (!isLoading) {
//       const tl = gsap.timeline();
//       tl.from(headingRef.current, {
//         y: "100%",
//         duration: 0.8,
//         ease: "power3.out",
//         delay: 0.2,
//       });
//       tl.from(
//         imageRefs.current,
//         {
//           scale: 0,
//           opacity: 0,
//           duration: 1.2,
//           ease: "power3.out",
//           stagger: 0.1,
//         },
//         "-=0.5"
//       );

//       gsap.set(planeRef.current, {
//         x: 0,
//         y: 0,
//         scale: 0,
//         opacity: 0,
//         transformOrigin: "center center",
//       });
//       gsap.set(flyingTextRef.current, { opacity: 0, y: -20 });
//       gsap.set(journeyTextRefs.current, { opacity: 0, scale: 0.8 });

//       gsap.to(imageRefs.current, {
//         x: (i) => (imageData[i].className.includes("left") ? "-150%" : "150%"),
//         y: (i) => (imageData[i].className.includes("top") ? "-150%" : "150%"),
//         ease: "power1.inOut",
//         scrollTrigger: {
//           trigger: heroRef.current,
//           start: "top top",
//           end: "bottom+=50% top",
//           scrub: 2,
//         },
//       });

//       ScrollTrigger.create({
//         trigger: document.body,
//         start: "top top",
//         end: "bottom bottom",
//         scrub: 1,
//         onUpdate: (self) => {
//           const progress = self.progress;
//           const planeProgress = Math.max(0, (progress - 0.05) / 0.95);

//           const pathWidth = 1320;
//           const pathHeight = 2149;

//           // Scale factors for positioning on screen
//           const scaleX = (window.innerWidth * 0.8) / pathWidth;

//           // --- KEY CHANGE HERE ---
//           // Reduced vertical scale from 1.8 to 0.8. This constrains the plane's
//           // vertical travel to 80% of the viewport height, keeping it visible.
//           const scaleY = (window.innerHeight * 0.8) / pathHeight;

//           if (progress > 0.05) {
//             gsap.set("#static-plane", { opacity: 0 });

//             const pathPos = getPathPosition(planeProgress);
//             const offsetX = (pathPos.x - 445.572) * scaleX;
//             const offsetY = (pathPos.y - 149.453) * scaleY;

//             let rotation = 0;
//             if (planeProgress < 0.99) {
//               const nextPos = getPathPosition(
//                 Math.min(1, planeProgress + 0.01)
//               );
//               const deltaX = (nextPos.x - pathPos.x) * scaleX;
//               const deltaY = (nextPos.y - pathPos.y) * scaleY;
//               rotation = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
//             }

//             gsap.set(planeRef.current, {
//               opacity: 1,
//               scale: Math.max(0.5, 1.2 - planeProgress * 0.4),
//               x: offsetX,
//               y: offsetY,
//               rotation: rotation,
//             });

//             if (planeProgress > 0.1 && planeProgress < 0.6) {
//               gsap.set(flyingTextRef.current, {
//                 opacity: Math.sin(planeProgress * Math.PI),
//                 y: -20 + planeProgress * 60,
//                 x: offsetX * 0.1,
//               });
//             } else {
//               gsap.set(flyingTextRef.current, { opacity: 0 });
//             }
//           } else {
//             gsap.set("#static-plane", { opacity: 1 });
//             gsap.set(planeRef.current, { opacity: 0 });
//             gsap.set(flyingTextRef.current, { opacity: 0 });
//           }

//           journeyData.forEach((item, i) => {
//             const textEl = journeyTextRefs.current[i];
//             if (!textEl) return;
//             const visibilityRange = 0.04;
//             const distance = Math.abs(progress - item.progress);
//             let opacity = 0;
//             if (distance < visibilityRange) {
//               opacity = 1 - distance / visibilityRange;
//               const textPathPos = getPathPosition(item.progress);
//               const x = (textPathPos.x - 445.572) * scaleX;
//               const y = (textPathPos.y - 149.453) * scaleY; // This now uses the corrected scaleY
//               const sideOffset = window.innerWidth > 768 ? 200 : 120;
//               const offsetX = item.side === "right" ? sideOffset : -sideOffset;
//               gsap.to(textEl, {
//                 opacity: opacity,
//                 x: x + offsetX,
//                 y: y,
//                 scale: 0.8 + opacity * 0.2,
//                 duration: 0.3,
//                 ease: "power2.out",
//               });
//             } else {
//               gsap.to(textEl, { opacity: 0, duration: 0.3 });
//             }
//           });
//         },
//       });

//       ScrollTrigger.create({
//         trigger: heroRef.current,
//         start: "top top",
//         end: "bottom+=100% top",
//         pin: true,
//         pinSpacing: false,
//       });
//     }
//   }, [isLoading]);

//   return (
//     <>
//       {isLoading && (
//         <div className="flex items-center justify-center fixed inset-0 z-[1000] bg-violet-50">
//           <div className="flex space-x-2">
//             <div className="w-3 h-3 rounded-full bg-violet-500 animate-pulse"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-600 animate-pulse delay-200"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-700 animate-pulse delay-400"></div>
//           </div>
//         </div>
//       )}

//       <svg
//         className="absolute opacity-0 pointer-events-none"
//         width="0"
//         height="0"
//       >
//         <path
//           id="flight-path"
//           d="M445.572 149.453C497.402 -36.4302 1005.7 -47.7057 1167.75 115.376C1329.8 278.457 -94.1691 330.837 283.522 577.846C661.213 824.856 1456.63 687.379 1298.1 930.784C1139.57 1174.19 -301.269 1371.35 58.0602 1651.26C417.39 1931.18 1449.58 2011.51 1167.75 2052.88C885.927 2094.26 732.331 2151.71 737.968 2147.81"
//           stroke="transparent"
//           fill="none"
//         />
//       </svg>

//       <div
//         ref={planeRef}
//         className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999] pointer-events-none"
//       >
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           viewBox="0 0 100 100"
//           width="200"
//           height="300"
//           role="img"
//           aria-label="Flying red paper plane"
//           className="drop-shadow-lg"
//         >
//           <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//           <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//           <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//           <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//         </svg>
//         {/* <div ref={flyingTextRef} className="absolute -top-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
//           <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-700 shadow-lg border border-white/20">
//             ✈️ Flying to your dreams...
//           </span>
//         </div> */}
//       </div>

//       {journeyData.map((item, i) => (
//         <div
//           key={item.text}
//           ref={(el) => (journeyTextRefs.current[i] = el)}
//           className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[998] pointer-events-none ${
//             item.side === "left" ? "text-right" : "text-left"
//           }`}
//           style={{
//             transformOrigin:
//               item.side === "left" ? "right center" : "left center",
//           }}
//         >
//           <span className="bg-white/90 backdrop-blur-md px-5 py-3 rounded-full text-md md:text-lg font-semibold text-gray-800 shadow-xl border border-white/30">
//             {item.text}
//           </span>
//         </div>
//       ))}

//       <div ref={heroRef} className="relative h-screen  w-screen ">
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 overflow-hidden">
//           <h1
//             ref={headingRef}
//             className="text-6xl md:text-8xl lg:text-[15rem] font-bold text-gray-800 flex items-center justify-center tracking-tight"
//           >
//             DRE
//             <span className="inline-block mx-2 relative">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 viewBox="0 0 100 100"
//                 width="200"
//                 height="300"
//                 role="img"
//                 aria-label="Red paper plane"
//                 className="transition-opacity duration-500"
//                 id="static-plane"
//               >
//                 <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//                 <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//                 <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//                 <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//               </svg>
//             </span>
//             MDESK
//           </h1>
//         </div>

//         {imageData.map((image, i) => (
//           <img
//             key={image.id}
//             ref={(el) => (imageRefs.current[i] = el)}
//             src={getImageSrc(i)}
//             alt={`Educational ${i + 1}`}
//             className={`absolute object-cover rounded-lg shadow-lg ${image.className}`}
//             onLoad={handleImageLoad}
//             onError={handleImageLoad}
//           />
//         ))}

//         {/* <h4 className="absolute bottom-8 left-1/2 -translate-x-1/2 text-base font-light text-gray-600 z-50 bg-white/70 backdrop-blur-sm px-6 py-2 rounded-full">
//           ✨ Unleash the new reality
//         </h4> */}
//       </div>

//       {/* The rest of your page sections remain unchanged */}
//       {/* Section 1 */}

//       {/* ADDED: flex to center the content vertically and horizontally */}
//       {/* CHANGED: Text colors from white/light-gray to dark gray for readability */}
//       <div className="h-screen flex items-center justify-center"></div>

//       {/* Section 2 */}
//       {/* CHANGED: Text color from white to dark gray */}
//       <div

//         className="h-screen flex items-center justify-center py-20"
//       >
//         <h2 className="text-6xl mr-80 md:text-8xl lg:text-[15rem] font-bold text-gray-800">
//           A
//         </h2>
//       </div>

//       {/* Section 3 */}
//       {/* CHANGED: All text colors from white/light-gray to dark gray */}
//       <div className="min-h-screen py-[600px] ">
//         <div className="container mx-auto px-8">
//           <h2 className="text-6xl font-bold text-gray-800 text-center mb-16">
//             Your Learning Journey
//           </h2>
//           <div className="max-w-4xl mx-auto">
//             {[
//               {
//                 step: "01",
//                 title: "Start Your Adventure",
//                 desc: "Begin with personalized assessments to understand your learning style and goals.",
//               },
//               {
//                 step: "02",
//                 title: "Follow Your Path",
//                 desc: "Navigate through carefully crafted learning modules designed just for you.",
//               },
//               {
//                 step: "03",
//                 title: "Achieve Greatness",
//                 desc: "Unlock achievements, build skills, and transform your dreams into reality.",
//               },
//             ].map((item, index) => (
//               <div key={index} className="flex items-center mb-16 group">
//                 <div className="bg-gradient-to-r from-pink-500 to-violet-500 text-white text-3xl font-bold w-20 h-20 rounded-full flex items-center justify-center mr-8 group-hover:scale-110 transition-transform duration-300">
//                   {item.step}
//                 </div>
//                 <div className="flex-1">
//                   <h3 className="text-3xl font-bold text-gray-800 mb-4">
//                     {item.title}
//                   </h3>
//                   <p className="text-gray-600 text-xl leading-relaxed">
//                     {item.desc}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Section 4 */}
//       {/* REMOVED: bg-gradient-to-br from-violet-900 ... */}
//       {/* CHANGED: All text colors from white/light-gray to dark gray */}
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center max-w-4xl mx-auto px-8">
//           <h2 className="text-7xl font-bold text-gray-800 mb-8">
//             Ready to Soar?
//           </h2>
//           <p className="text-2xl text-gray-600 mb-12 leading-relaxed">
//             Join thousands of learners who have transformed their lives with
//             DreamDesk. Your journey to success starts with a single scroll.
//           </p>
//           <div className="space-y-6">
//             <button className="bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600 text-white text-xl font-bold py-4 px-12 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl">
//               Start Your Journey Now
//             </button>
//             <div className="text-gray-500 text-lg">
//               ✨ Free trial • No credit card required
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Section 5 */}
//       {/* REMOVED: bg-gradient-to-br from-gray-900 to-black */}
//       {/* CHANGED: All text colors from white/light-gray to dark gray */}
//       <div className="h-screen flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-5xl font-bold text-gray-800 mb-8">
//             Thank You for Flying with Us
//           </h2>
//           <p className="text-xl text-gray-600 mb-8">
//             The plane has completed its journey. Your adventure begins now.
//           </p>
//           <div className="text-8xl mb-8">🛬</div>
//           <div className="text-gray-700">
//             © 2025 DreamDesk. All rights reserved.
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Hero;

// import React, { useEffect, useRef, useState } from "react";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/all";

// gsap.registerPlugin(ScrollTrigger);

// // --- Data for our 7 animated images ---
// const imageData = [
//   { id: 1, className: "w-[22%] right-[24%] bottom-[15%] z-[9]" },
//   { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]" },
//   { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]" },
//   { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]" },
//   { id: 5, className: "w-[25%] bottom-[40%] z-[3]" },
//   { id: 6, className: "w-[27%] right-[28%] z-[2]" },
// ];

// // --- Data for the flying journey text ---
// const journeyData = [
//   { text: "Unleash Your Potential ✨", progress: 0.2, side: "right" },
//   { text: "Discover New Ideas 💡", progress: 0.35, side: "left" },
//   { text: "Build Your Skills 🛠️", progress: 0.5, side: "right" },
//   { text: "Achieve Greatness 🏆", progress: 0.65, side: "left" },
//   { text: "The Future is Yours 🚀", progress: 0.8, side: "right" },
// ];

// // --- Data for the new animated Journey Path section ---


// const Hero = () => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadedImages, setLoadedImages] = useState(0);
//   const journeySection1Ref = useRef(null);
//   const journeySection2Ref = useRef(null);
//   const journeySection3Ref = useRef(null);

//   const heroRef = useRef(null);
//   const imageRefs = useRef([]);
//   const headingRef = useRef(null);
//   const planeRef = useRef(null);
//   const flyingTextRef = useRef(null);
//   const journeyTextRefs = useRef([]);
//   const aLetterRef = useRef(null);

//   const totalImages = imageData.length;

//   const getImageSrc = (index) => `/img/edu-${(index % 6) + 1}.jpg`;

//   const handleImageLoad = () => {
//     setLoadedImages((prev) => prev + 1);
//   };

//   useEffect(() => {
//     if (loadedImages >= totalImages) {
//       setIsLoading(false);
//     }
//   }, [loadedImages, totalImages]);

//   // Function to calculate position along SVG path with S-curve after DREAMDESK
//   const getPathPosition = (progress) => {
//     const t = Math.max(0, Math.min(1, progress));
//     let x, y;
//     if (t <= 0.16) {
//       const localT = t / 0.16;
//       x = 445.572 + (1167.75 - 445.572) * localT;
//       y =
//         149.453 +
//         (115.376 - 149.453) * localT +
//         Math.sin(localT * Math.PI) * 100;
//     } else if (t <= 0.32) {
//       const localT = (t - 0.16) / 0.16;
//       x = 1167.75 + (283.522 - 1167.75) * localT;
//       y =
//         115.376 +
//         (577.846 - 115.376) * localT +
//         Math.sin(localT * Math.PI) * 150;
//     } else if (t <= 0.48) {
//       const localT = (t - 0.32) / 0.16;
//       x = 283.522 + (1298.1 - 283.522) * localT;
//       y =
//         577.846 +
//         (930.784 - 577.846) * localT +
//         Math.cos(localT * Math.PI) * 120;
//     } else if (t <= 0.64) {
//       const localT = (t - 0.48) / 0.16;
//       x = 1298.1 + (58.0602 - 1298.1) * localT;
//       y =
//         930.784 +
//         (1651.26 - 930.784) * localT +
//         Math.sin(localT * Math.PI * 1.5) * 200;
//     } else if (t <= 0.8) {
//       // Enhanced S-curve section after leaving DREAMDESK
//       const localT = (t - 0.64) / 0.16;
//       const baseX = 58.0602 + (1167.75 - 58.0602) * localT;
//       const baseY = 1651.26 + (2052.88 - 1651.26) * localT;

//       // Create pronounced S-curve
//       const sCurveAmplitude = 300; // Increased amplitude for more pronounced S
//       const sCurveFrequency = 1.5; // Frequency of the S-curve

//       // S-curve formula: creates smooth S-shape
//       const sCurve =
//         Math.sin(localT * Math.PI * sCurveFrequency) *
//         sCurveAmplitude *
//         (1 - localT * 0.3);

//       x = baseX + sCurve;
//       y = baseY + Math.cos(localT * Math.PI) * 100;
//     } else {
//       // Final section with gentle S continuation
//       const localT = (t - 0.8) / 0.2;
//       const baseX = 1167.75 + (737.968 - 1167.75) * localT;
//       const baseY = 2052.88 + (2147.81 - 2052.88) * localT;

//       // Gentle S completion
//       const finalSCurve = Math.sin(localT * Math.PI * 2) * 100 * (1 - localT);

//       x = baseX + finalSCurve;
//       y = baseY + Math.sin(localT * Math.PI * 2) * 50;
//     }
//     return { x, y };
//   };

//   useGSAP(() => {
//     if (!isLoading) {
//       const tl = gsap.timeline();
//       tl.from(headingRef.current, {
//         y: "100%",
//         duration: 0.8,
//         ease: "power3.out",
//         delay: 0.2,
//       });

//       tl.from(
//         imageRefs.current,
//         {
//           scale: 0,
//           opacity: 0,
//           duration: 1.2,
//           ease: "power3.out",
//           stagger: 0.1,
//         },
//         "-=0.5"
//       );

//      // --- NEW INDIVIDUAL ANIMATIONS FOR THE JOURNEY PATH ---
      
//       // Animation for Section 1 (slides in from left)
//       gsap.from(journeySection1Ref.current.querySelectorAll(".journey-text, .journey-image"), {
//         opacity: 0,
//         x: -50,
//         stagger: 0.2,
//         duration: 0.8,
//         ease: "power3.out",
//         scrollTrigger: {
//             trigger: journeySection1Ref.current,
//             start: "top 80%",
//             toggleActions: "play none none reverse"
//         }
//       });

//       // Animation for Section 2 (slides in from right)
//       gsap.from(journeySection2Ref.current.querySelectorAll(".journey-text, .journey-image"), {
//         opacity: 0,
//         x: 50,
//         stagger: 0.2,
//         duration: 0.8,
//         ease: "power3.out",
//         scrollTrigger: {
//             trigger: journeySection2Ref.current,
//             start: "top 80%",
//             toggleActions: "play none none reverse"
//         }
//       });

//       // Animation for Section 3 (slides in from left)
//       gsap.from(journeySection3Ref.current.querySelectorAll(".journey-text, .journey-image"), {
//         opacity: 0,
//         x: -50,
//         stagger: 0.2,
//         duration: 0.8,
//         ease: "power3.out",
//         scrollTrigger: {
//             trigger: journeySection3Ref.current,
//             start: "top 80%",
//             toggleActions: "play none none reverse"
//         }
//       });

//       gsap.set(planeRef.current, {
//         x: 0,
//         y: 0,
//         scale: 0,
//         opacity: 0,
//         transformOrigin: "center center",
//       });
//       gsap.set(flyingTextRef.current, { opacity: 0, y: -20 });
//       gsap.set(journeyTextRefs.current, { opacity: 0, scale: 0.8 });

//       // Set initial state for the A letter
//       gsap.set(aLetterRef.current, {
//         scale: 0,
//         opacity: 0,
//         transformOrigin: "center center",
//       });

//       gsap.to(imageRefs.current, {
//         x: (i) => (imageData[i].className.includes("left") ? "-150%" : "150%"),
//         y: (i) => (imageData[i].className.includes("top") ? "-150%" : "150%"),
//         ease: "power1.inOut",
//         scrollTrigger: {
//           trigger: heroRef.current,
//           start: "top top",
//           end: "bottom+=50% top",
//           scrub: 2,
//         },
//       });

      

//       // Animation for the A letter section
//       ScrollTrigger.create({
//         trigger: ".a-letter-section",
//         start: "top 80%",
//         end: "bottom 20%",
//         onEnter: () => {
//           gsap.to(aLetterRef.current, {
//             scale: 1,
//             opacity: 1,
//             duration: 1.2,
//             ease: "elastic.out(1, 0.8)",
//             rotation: 360,
//           });
//         },
//         onLeave: () => {
//           gsap.to(aLetterRef.current, {
//             scale: 0.8,
//             opacity: 0.7,
//             duration: 0.6,
//             ease: "power2.out",
//           });
//         },
//         onEnterBack: () => {
//           gsap.to(aLetterRef.current, {
//             scale: 1,
//             opacity: 1,
//             duration: 0.8,
//             ease: "back.out(1.7)",
//           });
//         },
//         onLeaveBack: () => {
//           gsap.to(aLetterRef.current, {
//             scale: 0,
//             opacity: 0,
//             duration: 0.6,
//             ease: "power2.in",
//           });
//         },
//       });

//       ScrollTrigger.create({
//         trigger: document.body,
//         start: "top top",
//         end: "bottom bottom",
//         scrub: 1,
//         onUpdate: (self) => {
//           const progress = self.progress;
//           const planeProgress = Math.max(0, (progress - 0.05) / 0.95);

//           const pathWidth = 1320;
//           const pathHeight = 2149;

//           // Scale factors for positioning on screen
//           const scaleX = (window.innerWidth * 0.8) / pathWidth;

//           // --- KEY CHANGE HERE ---
//           // Reduced vertical scale from 1.8 to 0.8. This constrains the plane's
//           // vertical travel to 80% of the viewport height, keeping it visible.
//           const scaleY = (window.innerHeight * 0.8) / pathHeight;

//           if (progress > 0.05) {
//             gsap.set("#static-plane", { opacity: 0 });

//             const pathPos = getPathPosition(planeProgress);
//             const offsetX = (pathPos.x - 445.572) * scaleX;
//             const offsetY = (pathPos.y - 149.453) * scaleY;

//             let rotation = 0;
//             if (planeProgress < 0.99) {
//               const nextPos = getPathPosition(
//                 Math.min(1, planeProgress + 0.01)
//               );
//               const deltaX = (nextPos.x - pathPos.x) * scaleX;
//               const deltaY = (nextPos.y - pathPos.y) * scaleY;
//               rotation = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
//             }

//             gsap.set(planeRef.current, {
//               opacity: 1,
//               scale: Math.max(0.5, 1.2 - planeProgress * 0.4),
//               x: offsetX,
//               y: offsetY,
//               rotation: rotation,
//             });

//             if (planeProgress > 0.1 && planeProgress < 0.6) {
//               gsap.set(flyingTextRef.current, {
//                 opacity: Math.sin(planeProgress * Math.PI),
//                 y: -20 + planeProgress * 60,
//                 x: offsetX * 0.1,
//               });
//             } else {
//               gsap.set(flyingTextRef.current, { opacity: 0 });
//             }
//           } else {
//             gsap.set("#static-plane", { opacity: 1 });
//             gsap.set(planeRef.current, { opacity: 0 });
//             gsap.set(flyingTextRef.current, { opacity: 0 });
//           }

//           journeyData.forEach((item, i) => {
//             const textEl = journeyTextRefs.current[i];
//             if (!textEl) return;
//             const visibilityRange = 0.04;
//             const distance = Math.abs(progress - item.progress);
//             let opacity = 0;
//             if (distance < visibilityRange) {
//               opacity = 1 - distance / visibilityRange;
//               const textPathPos = getPathPosition(item.progress);
//               const x = (textPathPos.x - 445.572) * scaleX;
//               const y = (textPathPos.y - 149.453) * scaleY; // This now uses the corrected scaleY
//               const sideOffset = window.innerWidth > 768 ? 200 : 120;
//               const offsetX = item.side === "right" ? sideOffset : -sideOffset;
//               gsap.to(textEl, {
//                 opacity: opacity,
//                 x: x + offsetX,
//                 y: y,
//                 scale: 0.8 + opacity * 0.2,
//                 duration: 0.3,
//                 ease: "power2.out",
//               });
//             } else {
//               gsap.to(textEl, { opacity: 0, duration: 0.3 });
//             }
//           });
//         },
//       });

//       ScrollTrigger.create({
//         trigger: heroRef.current,
//         start: "top top",
//         end: "bottom+=100% top",
//         pin: true,
//         pinSpacing: false,
//       });
//     }
//   }, [isLoading]);

//   return (
//     <>
//       {isLoading && (
//         <div className="flex items-center justify-center fixed inset-0 z-[1000] bg-violet-50">
//           <div className="flex space-x-2">
//             <div className="w-3 h-3 rounded-full bg-violet-500 animate-pulse"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-600 animate-pulse delay-200"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-700 animate-pulse delay-400"></div>
//           </div>
//         </div>
//       )}

//       <svg
//         className="absolute opacity-0 pointer-events-none"
//         width="0"
//         height="0"
//       >
//         <path
//           id="flight-path"
//           d="M445.572 149.453C497.402 -36.4302 1005.7 -47.7057 1167.75 115.376C1329.8 278.457 -94.1691 330.837 283.522 577.846C661.213 824.856 1456.63 687.379 1298.1 930.784C1139.57 1174.19 -301.269 1371.35 58.0602 1651.26C417.39 1931.18 1449.58 2011.51 1167.75 2052.88C885.927 2094.26 732.331 2151.71 737.968 2147.81"
//           stroke="transparent"
//           fill="none"
//         />
//       </svg>

//       <div
//         ref={planeRef}
//         className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999] pointer-events-none"
//       >
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           viewBox="0 0 100 100"
//           width="200"
//           height="300"
//           role="img"
//           aria-label="Flying red paper plane"
//           className="drop-shadow-lg"
//         >
//           <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//           <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//           <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//           <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//         </svg>
//         {/* <div ref={flyingTextRef} className="absolute -top-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
//           <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-700 shadow-lg border border-white/20">
//             ✈️ Flying to your dreams...
//           </span>
//         </div> */}
//       </div>

//       {journeyData.map((item, i) => (
//         <div
//           key={item.text}
//           ref={(el) => (journeyTextRefs.current[i] = el)}
//           className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[998] pointer-events-none ${
//             item.side === "left" ? "text-right" : "text-left"
//           }`}
//           style={{
//             transformOrigin:
//               item.side === "left" ? "right center" : "left center",
//           }}
//         >
//           <span className="bg-white/90 backdrop-blur-md px-5 py-3 rounded-full text-md md:text-lg font-semibold text-gray-800 shadow-xl border border-white/30">
//             {item.text}
//           </span>
//         </div>
//       ))}

//       <div ref={heroRef} className="relative h-screen  w-screen ">
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 overflow-hidden">
//           <h1
           
//             className="text-6xl md:text-8xl lg:text-[15rem] font-bold text-gray-800 flex items-center justify-center tracking-tight"
//           >
//             DRE
//             <div className="flex items-center flex-col ">
//               <span className="inline-block mx-2 relative">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   viewBox="0 0 100 100"
//                   width="200"
//                   height="300"
//                   role="img"
//                   aria-label="Red paper plane"
//                   className="transition-opacity duration-500"
//                   id="static-plane"
//                 >
//                   <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//                   <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//                   <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//                   <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//                 </svg>
//               </span>
            

//               <img  ref={headingRef} src="/img/bulb.png" alt="Flying red paper plane" />

//             </div>
//             MDESK
//           </h1>
//         </div>

//         {imageData.map((image, i) => (
//           <img
//             key={image.id}
//             ref={(el) => (imageRefs.current[i] = el)}
//             src={getImageSrc(i)}
//             alt={`Educational ${i + 1}`}
//             className={`absolute object-cover rounded-lg shadow-lg ${image.className}`}
//             onLoad={handleImageLoad}
//             onError={handleImageLoad}
//           />
//         ))}

       
//       </div>

//       {/* The rest of your page sections remain unchanged */}
//       {/* Section 1 */}

//       {/* ADDED: flex to center the content vertically and horizontally */}
//       {/* CHANGED: Text colors from white/light-gray to dark gray for readability */}
//       <div className="h-screen flex items-center justify-center"></div>

//       {/* Section 2 - The A Letter with Animation */}
//       {/* CHANGED: Text color from white to dark gray */}
//       <div className="a-letter-section h-screen flex items-center justify-center  ">
//         <div ref={aLetterRef} className="pr-[40vh] pb-[20vh]">
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             viewBox="0 0 100 100"
//             width="200"
//             height="300"
//             role="img"
//             aria-label="Flying red paper plane"
//             className="drop-shadow-lg"
//           >
//             <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//             <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//             <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//             <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//           </svg>

         
//         </div>
//       </div>

//   {/* --- NEW STUDENT JOURNEY PATH SECTION (NO LOOP) --- */}
//       <div className="my-40 md:py-32">
//         <div className="container mx-auto px-8 space-y-20 md:space-y-32">

//             {/* --- Journey Path Section 1 --- */}
//             <div 
//                 ref={journeySection1Ref}
//                 className="journey-section flex flex-col md:flex-row-reverse items-center gap-10 md:gap-20"
//             >
//                 {/* Text Content */}
//                 <div className="md:w-1/2 text-center md:text-left">
//                     <h3 className="journey-text text-4xl md:text-5xl font-bold text-gray-800 mb-4">Feeling Lost in Your Career Path?</h3>
//                     <p className="journey-text text-lg md:text-xl text-gray-600 leading-relaxed">With endless options, choosing the right direction can be overwhelming. We're here to bring clarity to your confusion.</p>
//                 </div>

//                 {/* Image Content */}
//                 <div className="md:w-1/2">
//                     <div className="journey-image  aspect-video">
//                         <img src="/img/girl.png" alt="Feeling Lost" className="w-full h-full object-cover"/>
//                     </div>
//                 </div>
//             </div>

//             {/* --- Journey Path Section 2 --- */}
//             <div 
//                 ref={journeySection2Ref}
//                 className="journey-section flex flex-col md:flex-row items-center gap-10 md:gap-20"
//             >
//                 {/* Text Content */}
//                 <div className="md:w-1/2 text-center md:text-right">
//                     <h3 className="journey-text text-4xl md:text-5xl font-bold text-gray-800 mb-4">Discover Your True Passion</h3>
//                     <p className="journey-text text-lg md:text-xl text-gray-600 leading-relaxed">Our innovative tools help you explore your interests and strengths, revealing career paths you'll genuinely love.</p>
//                 </div>

//                 {/* Image Content */}
//                 <div className="md:w-1/2">
//                     <div className="journey-image  aspect-video">
//                         <img src="/img/girl-2.png" alt="Discovering Passion" className="w-full h-full object-cover"/>
//                     </div>
//                 </div>
//             </div>

//             {/* --- Journey Path Section 3 --- */}
//             <div 
//                 ref={journeySection3Ref}
//                 className="journey-section flex flex-col md:flex-row-reverse items-center gap-10 md:gap-20"
//             >
//                 {/* Text Content */}
//                 <div className="md:w-1/2 text-center md:text-left">
//                     <h3 className="journey-text text-4xl md:text-5xl font-bold text-gray-800 mb-4">Chart a Clear Course to Success</h3>
//                     <p className="journey-text text-lg md:text-xl text-gray-600 leading-relaxed">Once your passion is clear, we create a personalized step-by-step roadmap to guide you toward your dream job.</p>
//                 </div>

//                 {/* Image Content */}
//                 <div className="md:w-1/2">
//                     <div className="journey-image rounded-2xl shadow-2xl overflow-hidden aspect-video">
//                         <img src="/img/girl-3.jpg" alt="Charting a Course" className="w-full h-full object-cover"/>
//                     </div>
//                 </div>
//             </div>
            
//         </div>
//       </div>
//       {/* This is the "Ready to Soar?" section you already had */}
//       {/* <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center max-w-4xl mx-auto px-8">
//           <h2 className="text-7xl font-bold text-gray-800 mb-8">
//             Ready to Soar?
//           </h2>
//           <p className="text-2xl text-gray-600 mb-12 leading-relaxed">
//             Join thousands of learners who have transformed their lives with
//             DreamDesk. Your journey to success starts with a single scroll.
//           </p>
//           <div className="space-y-6">
//             <button className="bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600 text-white text-xl font-bold py-4 px-12 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl">
//               Start Your Journey Now
//             </button>
//             <div className="text-gray-500 text-lg">
//               ✨ Free trial • No credit card required
//             </div>
//           </div>
//         </div>
//       </div> */}
//     </>
//   );
// };

// export default Hero;


// import React, { useEffect, useRef, useState } from "react";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/all";

// gsap.registerPlugin(ScrollTrigger);

// // --- Data for our 7 animated images - positioned to pop out from bulb ---
// const imageData = [
//   { id: 1, className: "w-[22%] right-[24%] bottom-[15%] z-[9]", position: { x: "25%", y: "-15%", angle: 30 } },
//   { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]", position: { x: "-30%", y: "-20%", angle: -45 } },
//   { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]", position: { x: "40%", y: "25%", angle: 60 } },
//   { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]", position: { x: "-35%", y: "30%", angle: -30 } },
//   { id: 5, className: "w-[25%] bottom-[40%] z-[3]", position: { x: "15%", y: "45%", angle: 15 } },
//   { id: 6, className: "w-[27%] right-[28%] z-[2]", position: { x: "-20%", y: "-35%", angle: -60 } },
// ];

// // --- Data for the flying journey text ---
// const journeyData = [
//   { text: "Unleash Your Potential ✨", progress: 0.2, side: "right" },
//   { text: "Discover New Ideas 💡", progress: 0.35, side: "left" },
//   { text: "Build Your Skills 🛠️", progress: 0.5, side: "right" },
//   { text: "Achieve Greatness 🏆", progress: 0.65, side: "left" },
//   { text: "The Future is Yours 🚀", progress: 0.8, side: "right" },
// ];

// const Hero = () => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadedImages, setLoadedImages] = useState(0);
//   const journeySection1Ref = useRef(null);
//   const journeySection2Ref = useRef(null);
//   const journeySection3Ref = useRef(null);

//   const heroRef = useRef(null);
//   const imageRefs = useRef([]);
//   const headingRef = useRef(null);
//   const planeRef = useRef(null);
//   const flyingTextRef = useRef(null);
//   const journeyTextRefs = useRef([]);
//   const aLetterRef = useRef(null);

//   const totalImages = imageData.length;

//   const getImageSrc = (index) => `/img/edu-${(index % 6) + 1}.jpg`;

//   const handleImageLoad = () => {
//     setLoadedImages((prev) => prev + 1);
//   };

//   useEffect(() => {
//     if (loadedImages >= totalImages) {
//       setIsLoading(false);
//     }
//   }, [loadedImages, totalImages]);

//   // Function to calculate position along SVG path with S-curve after DREAMDESK
//   const getPathPosition = (progress) => {
//     const t = Math.max(0, Math.min(1, progress));
//     let x, y;
//     if (t <= 0.16) {
//       const localT = t / 0.16;
//       x = 445.572 + (1167.75 - 445.572) * localT;
//       y =
//         149.453 +
//         (115.376 - 149.453) * localT +
//         Math.sin(localT * Math.PI) * 100;
//     } else if (t <= 0.32) {
//       const localT = (t - 0.16) / 0.16;
//       x = 1167.75 + (283.522 - 1167.75) * localT;
//       y =
//         115.376 +
//         (577.846 - 115.376) * localT +
//         Math.sin(localT * Math.PI) * 150;
//     } else if (t <= 0.48) {
//       const localT = (t - 0.32) / 0.16;
//       x = 283.522 + (1298.1 - 283.522) * localT;
//       y =
//         577.846 +
//         (930.784 - 577.846) * localT +
//         Math.cos(localT * Math.PI) * 120;
//     } else if (t <= 0.64) {
//       const localT = (t - 0.48) / 0.16;
//       x = 1298.1 + (58.0602 - 1298.1) * localT;
//       y =
//         930.784 +
//         (1651.26 - 930.784) * localT +
//         Math.sin(localT * Math.PI * 1.5) * 200;
//     } else if (t <= 0.8) {
//       // Enhanced S-curve section after leaving DREAMDESK
//       const localT = (t - 0.64) / 0.16;
//       const baseX = 58.0602 + (1167.75 - 58.0602) * localT;
//       const baseY = 1651.26 + (2052.88 - 1651.26) * localT;

//       // Create pronounced S-curve
//       const sCurveAmplitude = 300; // Increased amplitude for more pronounced S
//       const sCurveFrequency = 1.5; // Frequency of the S-curve

//       // S-curve formula: creates smooth S-shape
//       const sCurve =
//         Math.sin(localT * Math.PI * sCurveFrequency) *
//         sCurveAmplitude *
//         (1 - localT * 0.3);

//       x = baseX + sCurve;
//       y = baseY + Math.cos(localT * Math.PI) * 100;
//     } else {
//       // Final section with gentle S continuation
//       const localT = (t - 0.8) / 0.2;
//       const baseX = 1167.75 + (737.968 - 1167.75) * localT;
//       const baseY = 2052.88 + (2147.81 - 2052.88) * localT;

//       // Gentle S completion
//       const finalSCurve = Math.sin(localT * Math.PI * 2) * 100 * (1 - localT);

//       x = baseX + finalSCurve;
//       y = baseY + Math.sin(localT * Math.PI * 2) * 50;
//     }
//     return { x, y };
//   };

//   useGSAP(() => {
//     if (!isLoading) {
//       const tl = gsap.timeline();
//       tl.from(headingRef.current, {
//         y: "100%",
//         duration: 0.8,
//         ease: "power3.out",
//         delay: 0.2,
//       });

//       // Position all images at the exact center of the bulb initially
//       gsap.set(imageRefs.current, {
//         scale: 0.05,
//         opacity: 0,
//         left: "40%",
//         top: "65%",
//         x: "-50%",
//         y: "-50%",
//         position: "absolute",
//         transformOrigin: "center center"
//       });

//      // --- NEW INDIVIDUAL ANIMATIONS FOR THE JOURNEY PATH ---
      
//       // Animation for Section 1 (slides in from left)
//       gsap.from(journeySection1Ref.current.querySelectorAll(".journey-text, .journey-image"), {
//         opacity: 0,
//         x: -50,
//         stagger: 0.2,
//         duration: 0.8,
//         ease: "power3.out",
//         scrollTrigger: {
//             trigger: journeySection1Ref.current,
//             start: "top 80%",
//             toggleActions: "play none none reverse"
//         }
//       });

//       // Animation for Section 2 (slides in from right)
//       gsap.from(journeySection2Ref.current.querySelectorAll(".journey-text, .journey-image"), {
//         opacity: 0,
//         x: 50,
//         stagger: 0.2,
//         duration: 0.8,
//         ease: "power3.out",
//         scrollTrigger: {
//             trigger: journeySection2Ref.current,
//             start: "top 80%",
//             toggleActions: "play none none reverse"
//         }
//       });

//       // Animation for Section 3 (slides in from left)
//       gsap.from(journeySection3Ref.current.querySelectorAll(".journey-text, .journey-image"), {
//         opacity: 0,
//         x: -50,
//         stagger: 0.2,
//         duration: 0.8,
//         ease: "power3.out",
//         scrollTrigger: {
//             trigger: journeySection3Ref.current,
//             start: "top 80%",
//             toggleActions: "play none none reverse"
//         }
//       });

//       gsap.set(planeRef.current, {
//         x: 0,
//         y: 0,
//         scale: 0,
//         opacity: 0,
//         transformOrigin: "center center",
//       });
//       gsap.set(flyingTextRef.current, { opacity: 0, y: -20 });
//       gsap.set(journeyTextRefs.current, { opacity: 0, scale: 0.8 });

//       // Set initial state for the A letter
//       gsap.set(aLetterRef.current, {
//         scale: 0,
//         opacity: 0,
//         transformOrigin: "center center",
//       });

//       // Beautiful emergence animation from bulb with radial spread then normal positioning
//       gsap.timeline({
//         scrollTrigger: {
//           trigger: heroRef.current,
//           start: "top top",
//           end: "bottom+=50% top",
//           scrub: 2,
//         }
//       })
//       .to(imageRefs.current, {
//         // Phase 1: emerge from bulb center
//         scale: 0.6,
//         opacity: 0.8,
//         duration: 0.1,
//         ease: "power2.out",
//         stagger: 0.04
//       })
//       .to(imageRefs.current, {
//         // Phase 2: brief radial burst from center
//         x: (i) => {
//           const pos = imageData[i].position;
//           return `calc(-50% + ${parseInt(pos.x) * 2}px)`;
//         },
//         y: (i) => {
//           const pos = imageData[i].position;
//           return `calc(-50% + ${parseInt(pos.y) * 2}px)`;
//         },
//         rotation: (i) => imageData[i].position.angle * 0.5,
//         scale: 0.8,
//         opacity: 1,
//         duration: 0.15,
//         ease: "power2.out",
//         stagger: 0.02
//       }, "-=0.05")
//       .to(imageRefs.current, {
//         // Phase 3: spread to normal positions around DREAMDESK
//         left: (i) => {
//           const className = imageData[i].className;
//           if (className.includes('right-[24%]')) return '76%';
//           if (className.includes('left-[21%]')) return '21%';
//           if (className.includes('left-[34%]')) return '34%';
//           if (className.includes('left-[52%]')) return '52%';
//           if (className.includes('right-[28%]')) return '72%';
//           return '50%';
//         },
//         top: (i) => {
//           const className = imageData[i].className;
//           if (className.includes('top-[7%]')) return '7%';
//           if (className.includes('top-[12%]')) return '12%';
//           if (className.includes('bottom-[15%]')) return '85%';
//           if (className.includes('bottom-[29%]')) return '71%';
//           if (className.includes('bottom-[40%]')) return '60%';
//           return '50%';
//         },
//         x: "-50%",
//         y: "-50%",
//         rotation: 0,
//         scale: 1,
//         duration: 0.5,
//         ease: "back.out(1.2)",
//         stagger: 0.03
//       }, "-=0.1")
//       .to(imageRefs.current, {
//         // Phase 4: final exit off-screen
//         x: (i) => {
//           const pos = imageData[i].position;
//           return parseInt(pos.x) > 0 ? "200%" : "-200%";
//         },
//         y: (i) => {
//           const pos = imageData[i].position;
//           return parseInt(pos.y) > 0 ? "200%" : "-200%";
//         },
//         rotation: (i) => imageData[i].position.angle,
//         scale: 0.3,
//         opacity: 0,
//         duration: 0.25,
//         ease: "power2.in",
//         stagger: 0.02
//       });

//       // Animation for the A letter section
//       ScrollTrigger.create({
//         trigger: ".a-letter-section",
//         start: "top 80%",
//         end: "bottom 20%",
//         onEnter: () => {
//           gsap.to(aLetterRef.current, {
//             scale: 1,
//             opacity: 1,
//             duration: 1.2,
//             ease: "elastic.out(1, 0.8)",
//             rotation: 360,
//           });
//         },
//         onLeave: () => {
//           gsap.to(aLetterRef.current, {
//             scale: 0.8,
//             opacity: 0.7,
//             duration: 0.6,
//             ease: "power2.out",
//           });
//         },
//         onEnterBack: () => {
//           gsap.to(aLetterRef.current, {
//             scale: 1,
//             opacity: 1,
//             duration: 0.8,
//             ease: "back.out(1.7)",
//           });
//         },
//         onLeaveBack: () => {
//           gsap.to(aLetterRef.current, {
//             scale: 0,
//             opacity: 0,
//             duration: 0.6,
//             ease: "power2.in",
//           });
//         },
//       });

//       ScrollTrigger.create({
//         trigger: document.body,
//         start: "top top",
//         end: "bottom bottom",
//         scrub: 1,
//         onUpdate: (self) => {
//           const progress = self.progress;
//           const planeProgress = Math.max(0, (progress - 0.05) / 0.95);

//           const pathWidth = 1320;
//           const pathHeight = 2149;

//           // Scale factors for positioning on screen
//           const scaleX = (window.innerWidth * 0.8) / pathWidth;

//           // --- KEY CHANGE HERE ---
//           // Reduced vertical scale from 1.8 to 0.8. This constrains the plane's
//           // vertical travel to 80% of the viewport height, keeping it visible.
//           const scaleY = (window.innerHeight * 0.8) / pathHeight;

//           if (progress > 0.05) {
//             gsap.set("#static-plane", { opacity: 0 });

//             const pathPos = getPathPosition(planeProgress);
//             const offsetX = (pathPos.x - 445.572) * scaleX;
//             const offsetY = (pathPos.y - 149.453) * scaleY;

//             let rotation = 0;
//             if (planeProgress < 0.99) {
//               const nextPos = getPathPosition(
//                 Math.min(1, planeProgress + 0.01)
//               );
//               const deltaX = (nextPos.x - pathPos.x) * scaleX;
//               const deltaY = (nextPos.y - pathPos.y) * scaleY;
//               rotation = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
//             }

//             gsap.set(planeRef.current, {
//               opacity: 1,
//               scale: Math.max(0.5, 1.2 - planeProgress * 0.4),
//               x: offsetX,
//               y: offsetY,
//               rotation: rotation,
//             });

//             if (planeProgress > 0.1 && planeProgress < 0.6) {
//               gsap.set(flyingTextRef.current, {
//                 opacity: Math.sin(planeProgress * Math.PI),
//                 y: -20 + planeProgress * 60,
//                 x: offsetX * 0.1,
//               });
//             } else {
//               gsap.set(flyingTextRef.current, { opacity: 0 });
//             }
//           } else {
//             gsap.set("#static-plane", { opacity: 1 });
//             gsap.set(planeRef.current, { opacity: 0 });
//             gsap.set(flyingTextRef.current, { opacity: 0 });
//           }

//           journeyData.forEach((item, i) => {
//             const textEl = journeyTextRefs.current[i];
//             if (!textEl) return;
//             const visibilityRange = 0.04;
//             const distance = Math.abs(progress - item.progress);
//             let opacity = 0;
//             if (distance < visibilityRange) {
//               opacity = 1 - distance / visibilityRange;
//               const textPathPos = getPathPosition(item.progress);
//               const x = (textPathPos.x - 445.572) * scaleX;
//               const y = (textPathPos.y - 149.453) * scaleY; // This now uses the corrected scaleY
//               const sideOffset = window.innerWidth > 768 ? 200 : 120;
//               const offsetX = item.side === "right" ? sideOffset : -sideOffset;
//               gsap.to(textEl, {
//                 opacity: opacity,
//                 x: x + offsetX,
//                 y: y,
//                 scale: 0.8 + opacity * 0.2,
//                 duration: 0.3,
//                 ease: "power2.out",
//               });
//             } else {
//               gsap.to(textEl, { opacity: 0, duration: 0.3 });
//             }
//           });
//         },
//       });

//       ScrollTrigger.create({
//         trigger: heroRef.current,
//         start: "top top",
//         end: "bottom+=100% top",
//         pin: true,
//         pinSpacing: false,
//       });
//     }
//   }, [isLoading]);

//   return (
//     <>
//       {isLoading && (
//         <div className="flex items-center justify-center fixed inset-0 z-[1000] bg-violet-50">
//           <div className="flex space-x-2">
//             <div className="w-3 h-3 rounded-full bg-violet-500 animate-pulse"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-600 animate-pulse delay-200"></div>
//             <div className="w-3 h-3 rounded-full bg-violet-700 animate-pulse delay-400"></div>
//           </div>
//         </div>
//       )}

//       <svg
//         className="absolute opacity-0 pointer-events-none"
//         width="0"
//         height="0"
//       >
//         <path
//           id="flight-path"
//           d="M445.572 149.453C497.402 -36.4302 1005.7 -47.7057 1167.75 115.376C1329.8 278.457 -94.1691 330.837 283.522 577.846C661.213 824.856 1456.63 687.379 1298.1 930.784C1139.57 1174.19 -301.269 1371.35 58.0602 1651.26C417.39 1931.18 1449.58 2011.51 1167.75 2052.88C885.927 2094.26 732.331 2151.71 737.968 2147.81"
//           stroke="transparent"
//           fill="none"
//         />
//       </svg>

//       <div
//         ref={planeRef}
//         className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999] pointer-events-none"
//       >
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           viewBox="0 0 100 100"
//           width="200"
//           height="300"
//           role="img"
//           aria-label="Flying red paper plane"
//           className="drop-shadow-lg"
//         >
//           <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//           <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//           <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//           <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//         </svg>
//       </div>

//       {journeyData.map((item, i) => (
//         <div
//           key={item.text}
//           ref={(el) => (journeyTextRefs.current[i] = el)}
//           className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[998] pointer-events-none ${
//             item.side === "left" ? "text-right" : "text-left"
//           }`}
//           style={{
//             transformOrigin:
//               item.side === "left" ? "right center" : "left center",
//           }}
//         >
//           <span className="bg-white/90 backdrop-blur-md px-5 py-3 rounded-full text-md md:text-lg font-semibold text-gray-800 shadow-xl border border-white/30">
//             {item.text}
//           </span>
//         </div>
//       ))}

//       <div ref={heroRef} className="relative h-screen  w-screen ">
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 overflow-hidden">
//           <h1
           
//             className="text-6xl md:text-8xl lg:text-[15rem] font-bold text-gray-800 flex items-center justify-center tracking-tight"
//           >
//             DRE
//             <div className="flex items-center flex-col ">
//               <span className="inline-block mx-2 relative">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   viewBox="0 0 100 100"
//                   width="200"
//                   height="300"
//                   role="img"
//                   aria-label="Red paper plane"
//                   className="transition-opacity duration-500"
//                   id="static-plane"
//                 >
//                   <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//                   <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//                   <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//                   <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//                 </svg>
//               </span>
            
//               <img  ref={headingRef} src="/img/bulb.png" alt="Flying red paper plane" />
//             </div>
//             MDESK
//           </h1>
//         </div>

//         {imageData.map((image, i) => (
//           <img
//             key={image.id}
//             ref={(el) => (imageRefs.current[i] = el)}
//             src={getImageSrc(i)}
//             alt={`Educational ${i + 1}`}
//             className={`absolute object-cover rounded-xl shadow-2xl transform-gpu ${image.className}`}
//             style={{
//               transformOrigin: "center center",
//               filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.3))"
//             }}
//             onLoad={handleImageLoad}
//             onError={handleImageLoad}
//           />
//         ))}

       
//       </div>

//       {/* The rest of your page sections remain unchanged */}
//       {/* Section 1 */}

//       {/* ADDED: flex to center the content vertically and horizontally */}
//       {/* CHANGED: Text colors from white/light-gray to dark gray for readability */}
//       <div className="h-screen flex items-center justify-center"></div>

//       {/* Section 2 - The A Letter with Animation */}
//       {/* CHANGED: Text color from white to dark gray */}
//       <div className="a-letter-section h-screen flex items-center justify-center  ">
//         <div ref={aLetterRef} className="pr-[40vh] pb-[20vh]">
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             viewBox="0 0 100 100"
//             width="200"
//             height="300"
//             role="img"
//             aria-label="Flying red paper plane"
//             className="drop-shadow-lg"
//           >
//             <polygon points="50,2 6,98 42,88" fill="#ef4444" />
//             <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
//             <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
//             <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
//           </svg>

         
//         </div>
//       </div>

//   {/* --- NEW STUDENT JOURNEY PATH SECTION (NO LOOP) --- */}
//       <div className="my-40 md:py-32">
//         <div className="container mx-auto px-8 space-y-20 md:space-y-32">

//             {/* --- Journey Path Section 1 --- */}
//             <div 
//                 ref={journeySection1Ref}
//                 className="journey-section flex flex-col md:flex-row-reverse items-center gap-10 md:gap-20"
//             >
//                 {/* Text Content */}
//                 <div className="md:w-1/2 text-center md:text-left">
//                     <h3 className="journey-text text-4xl md:text-5xl font-bold text-gray-800 mb-4">Feeling Lost in Your Career Path?</h3>
//                     <p className="journey-text text-lg md:text-xl text-gray-600 leading-relaxed">With endless options, choosing the right direction can be overwhelming. We're here to bring clarity to your confusion.</p>
//                 </div>

//                 {/* Image Content */}
//                 <div className="md:w-1/2">
//                     <div className="journey-image  aspect-video">
//                         <img src="/img/girl.png" alt="Feeling Lost" className="w-full h-full object-cover"/>
//                     </div>
//                 </div>
//             </div>

//             {/* --- Journey Path Section 2 --- */}
//             <div 
//                 ref={journeySection2Ref}
//                 className="journey-section flex flex-col md:flex-row items-center gap-10 md:gap-20"
//             >
//                 {/* Text Content */}
//                 <div className="md:w-1/2 text-center md:text-right">
//                     <h3 className="journey-text text-4xl md:text-5xl font-bold text-gray-800 mb-4">Discover Your True Passion</h3>
//                     <p className="journey-text text-lg md:text-xl text-gray-600 leading-relaxed">Our innovative tools help you explore your interests and strengths, revealing career paths you'll genuinely love.</p>
//                 </div>

//                 {/* Image Content */}
//                 <div className="md:w-1/2">
//                     <div className="journey-image  aspect-video">
//                         <img src="/img/girl-2.png" alt="Discovering Passion" className="w-full h-full object-cover"/>
//                     </div>
//                 </div>
//             </div>

//             {/* --- Journey Path Section 3 --- */}
//             <div 
//                 ref={journeySection3Ref}
//                 className="journey-section flex flex-col md:flex-row-reverse items-center gap-10 md:gap-20"
//             >
//                 {/* Text Content */}
//                 <div className="md:w-1/2 text-center md:text-left">
//                     <h3 className="journey-text text-4xl md:text-5xl font-bold text-gray-800 mb-4">Chart a Clear Course to Success</h3>
//                     <p className="journey-text text-lg md:text-xl text-gray-600 leading-relaxed">Once your passion is clear, we create a personalized step-by-step roadmap to guide you toward your dream job.</p>
//                 </div>

//                 {/* Image Content */}
//                 <div className="md:w-1/2">
//                     <div className="journey-image rounded-2xl shadow-2xl overflow-hidden aspect-video">
//                         <img src="/img/girl-3.jpg" alt="Charting a Course" className="w-full h-full object-cover"/>
//                     </div>
//                 </div>
//             </div>
            
//         </div>
//       </div>
//     </>
//   );
// };

// export default Hero;

import React, { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

// --- Data for our 7 animated images - positioned to pop out from bulb ---
const imageData = [
  { id: 1, className: "w-[22%] right-[24%] bottom-[15%] z-[9]", position: { x: "25%", y: "-15%", angle: 30 } },
  { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]", position: { x: "-30%", y: "-20%", angle: -45 } },
  { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]", position: { x: "40%", y: "25%", angle: 60 } },
  { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]", position: { x: "-35%", y: "30%", angle: -30 } },
  { id: 5, className: "w-[25%] bottom-[40%] z-[3]", position: { x: "15%", y: "45%", angle: 15 } },
  { id: 6, className: "w-[27%] right-[28%] z-[2]", position: { x: "-20%", y: "-35%", angle: -60 } },
];

// --- Data for the flying journey text ---
const journeyData = [
  { text: "Unleash Your Potential ✨", progress: 0.2, side: "right" },
  { text: "Discover New Ideas 💡", progress: 0.35, side: "left" },
  { text: "Build Your Skills 🛠️", progress: 0.5, side: "right" },
  { text: "Achieve Greatness 🏆", progress: 0.65, side: "left" },
  { text: "The Future is Yours 🚀", progress: 0.8, side: "right" },
];

const Hero = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [loadedImages, setLoadedImages] = useState(0);
  const journeySection1Ref = useRef(null);
  const journeySection2Ref = useRef(null);
  const journeySection3Ref = useRef(null);

  const heroRef = useRef(null);
  const imageRefs = useRef([]);
  const headingRef = useRef(null);
  const planeRef = useRef(null);
  const flyingTextRef = useRef(null);
  const journeyTextRefs = useRef([]);
  const aLetterRef = useRef(null);

  const totalImages = imageData.length;

  const getImageSrc = (index) => `/img/edu-${(index % 6) + 1}.jpg`;

  const handleImageLoad = () => {
    setLoadedImages((prev) => prev + 1);
  };

  useEffect(() => {
    if (loadedImages >= totalImages) {
      setIsLoading(false);
    }
  }, [loadedImages, totalImages]);

  // Function to calculate position along SVG path with S-curve after DREAMDESK
  const getPathPosition = (progress) => {
    const t = Math.max(0, Math.min(1, progress));
    let x, y;
    if (t <= 0.16) {
      const localT = t / 0.16;
      x = 445.572 + (1167.75 - 445.572) * localT;
      y =
        149.453 +
        (115.376 - 149.453) * localT +
        Math.sin(localT * Math.PI) * 100;
    } else if (t <= 0.32) {
      const localT = (t - 0.16) / 0.16;
      x = 1167.75 + (283.522 - 1167.75) * localT;
      y =
        115.376 +
        (577.846 - 115.376) * localT +
        Math.sin(localT * Math.PI) * 150;
    } else if (t <= 0.48) {
      const localT = (t - 0.32) / 0.16;
      x = 283.522 + (1298.1 - 283.522) * localT;
      y =
        577.846 +
        (930.784 - 577.846) * localT +
        Math.cos(localT * Math.PI) * 120;
    } else if (t <= 0.64) {
      const localT = (t - 0.48) / 0.16;
      x = 1298.1 + (58.0602 - 1298.1) * localT;
      y =
        930.784 +
        (1651.26 - 930.784) * localT +
        Math.sin(localT * Math.PI * 1.5) * 200;
    } else if (t <= 0.8) {
      // Enhanced S-curve section after leaving DREAMDESK
      const localT = (t - 0.64) / 0.16;
      const baseX = 58.0602 + (1167.75 - 58.0602) * localT;
      const baseY = 1651.26 + (2052.88 - 1651.26) * localT;

      // Create pronounced S-curve
      const sCurveAmplitude = 300; // Increased amplitude for more pronounced S
      const sCurveFrequency = 1.5; // Frequency of the S-curve

      // S-curve formula: creates smooth S-shape
      const sCurve =
        Math.sin(localT * Math.PI * sCurveFrequency) *
        sCurveAmplitude *
        (1 - localT * 0.3);

      x = baseX + sCurve;
      y = baseY + Math.cos(localT * Math.PI) * 100;
    } else {
      // Final section with gentle S continuation
      const localT = (t - 0.8) / 0.2;
      const baseX = 1167.75 + (737.968 - 1167.75) * localT;
      const baseY = 2052.88 + (2147.81 - 2052.88) * localT;

      // Gentle S completion
      const finalSCurve = Math.sin(localT * Math.PI * 2) * 100 * (1 - localT);

      x = baseX + finalSCurve;
      y = baseY + Math.sin(localT * Math.PI * 2) * 50;
    }
    return { x, y };
  };

  useGSAP(() => {
    if (!isLoading) {
      const tl = gsap.timeline();
      tl.from(headingRef.current, {
        y: "100%",
        duration: 0.8,
        ease: "power3.out",
        delay: 0.2,
      });

      // Position all images at the exact center of the bulb initially - smaller size for light effect
      gsap.set(imageRefs.current, {
        scale: 0,
        opacity: 0,
        left: "40%", // Bulb center
        top: "65%",  // Bulb center
        x: "-50%",
        y: "-50%",
        position: "absolute",
        transformOrigin: "center center",
        filter: "brightness(1.2) saturate(1.3) drop-shadow(0 0 20px rgba(255,255,255,0.8))"
      });

     // --- NEW INDIVIDUAL ANIMATIONS FOR THE JOURNEY PATH ---
      
      // Animation for Section 1 (slides in from left)
      gsap.from(journeySection1Ref.current.querySelectorAll(".journey-text, .journey-image"), {
        opacity: 0,
        x: -50,
        stagger: 0.2,
        // duration: 0.8,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
            trigger: journeySection1Ref.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
      });

      // Animation for Section 2 (slides in from right)
      gsap.from(journeySection2Ref.current.querySelectorAll(".journey-text, .journey-image"), {
        opacity: 0,
        x: 50,
        stagger: 0.2,
        duration:0.8,
        ease: "power3.out",
        scrollTrigger: {
            trigger: journeySection2Ref.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
      });

      // Animation for Section 3 (slides in from left)
      gsap.from(journeySection3Ref.current.querySelectorAll(".journey-text, .journey-image"), {
        opacity: 0,
        x: -50,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
            trigger: journeySection3Ref.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
      });

      gsap.set(planeRef.current, {
        x: 0,
        y: 0,
        scale: 0,
        opacity: 0,
        transformOrigin: "center center",
      });
      gsap.set(flyingTextRef.current, { opacity: 0, y: -20 });
      gsap.set(journeyTextRefs.current, { opacity: 0, scale: 0.8 });

      // Set initial state for the A letter
      gsap.set(aLetterRef.current, {
        scale: 0,
        opacity: 0,
        transformOrigin: "center center",
      });

      // Beautiful light emergence animation - smooth and elegant
      gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom+=50% top",
          scrub: 1.5, // Smoother scrub
        }
      })
      .to(imageRefs.current, {
        // Phase 1: Gentle emergence like light rays
        scale: 0.15, // Very small initial size like light particles
        opacity: 0.3,
        duration: 0.2,
        ease: "power1.out",
        stagger: {
          amount: 0.3,
          from: "random"
        }
      })
      .to(imageRefs.current, {
        // Phase 2: Growing brightness and size
        scale: 0.4,
        opacity: 0.7,
        filter: "brightness(1.5) saturate(1.4) drop-shadow(0 0 30px rgba(255,255,255,1))",
        duration: 0.3,
        ease: "power2.out",
        stagger: {
          amount: 0.2,
          from: "random"
        }
      }, "-=0.1")
      .to(imageRefs.current, {
        // Phase 3: Smooth spread to final positions
        left: (i) => {
          const className = imageData[i].className;
          if (className.includes('right-[24%]')) return '76%';
          if (className.includes('left-[21%]')) return '21%';
          if (className.includes('left-[34%]')) return '34%';
          if (className.includes('left-[52%]')) return '52%';
          if (className.includes('right-[28%]')) return '72%';
          return '50%';
        },
        top: (i) => {
          const className = imageData[i].className;
          if (className.includes('top-[7%]')) return '7%';
          if (className.includes('top-[12%]')) return '12%';
          if (className.includes('bottom-[15%]')) return '85%';
          if (className.includes('bottom-[29%]')) return '71%';
          if (className.includes('bottom-[40%]')) return '60%';
          return '50%';
        },
        x: "-50%",
        y: "-50%",
        scale: 1,
        opacity: 1,
        filter: "brightness(1.1) saturate(1.2) drop-shadow(0 10px 25px rgba(0,0,0,0.2))",
        duration: 0.8,
        ease: "back.out(1.1)", // Gentler back ease
        stagger: {
          amount: 0.4,
          from: "center"
        }
      }, "-=0.15")
      .to(imageRefs.current, {
        // Phase 4: Final elegant exit
        x: (i) => {
          const pos = imageData[i].position;
          return parseInt(pos.x) > 0 ? "150%" : "-150%"; // Less aggressive movement
        },
        y: (i) => {
          const pos = imageData[i].position;
          return parseInt(pos.y) > 0 ? "150%" : "-150%"; // Less aggressive movement
        },
        rotation: (i) => imageData[i].position.angle * 0.5, // Gentler rotation
        scale: 0.5, // Larger exit size
        opacity: 0,
        filter: "brightness(2) saturate(2) drop-shadow(0 0 40px rgba(255,255,255,0.5))",
        duration: 0.6,
        ease: "power2.in",
        stagger: {
          amount: 0.3,
          from: "random"
        }
      });

      // Animation for the A letter section
      ScrollTrigger.create({
        trigger: ".a-letter-section",
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => {
          gsap.to(aLetterRef.current, {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: "elastic.out(1, 0.8)",
            rotation: 360,
          });
        },
        onLeave: () => {
          gsap.to(aLetterRef.current, {
            scale: 0.8,
            opacity: 0.7,
            duration: 0.6,
            ease: "power2.out",
          });
        },
        onEnterBack: () => {
          gsap.to(aLetterRef.current, {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
          });
        },
        onLeaveBack: () => {
          gsap.to(aLetterRef.current, {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            ease: "power2.in",
          });
        },
      });

      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const planeProgress = Math.max(0, (progress - 0.05) / 0.95);

          const pathWidth = 1320;
          const pathHeight = 2149;

          // Scale factors for positioning on screen
          const scaleX = (window.innerWidth * 0.8) / pathWidth;
          const scaleY = (window.innerHeight * 0.8) / pathHeight;

          if (progress > 0.05) {
            gsap.set("#static-plane", { opacity: 0 });

            const pathPos = getPathPosition(planeProgress);
            const offsetX = (pathPos.x - 445.572) * scaleX;
            const offsetY = (pathPos.y - 149.453) * scaleY;

            let rotation = 0;
            if (planeProgress < 0.99) {
              const nextPos = getPathPosition(
                Math.min(1, planeProgress + 0.01)
              );
              const deltaX = (nextPos.x - pathPos.x) * scaleX;
              const deltaY = (nextPos.y - pathPos.y) * scaleY;
              rotation = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
            }

            gsap.set(planeRef.current, {
              opacity: 1,
              scale: Math.max(0.5, 1.2 - planeProgress * 0.4),
              x: offsetX,
              y: offsetY,
              rotation: rotation,
            });

            if (planeProgress > 0.1 && planeProgress < 0.6) {
              gsap.set(flyingTextRef.current, {
                opacity: Math.sin(planeProgress * Math.PI),
                y: -20 + planeProgress * 60,
                x: offsetX * 0.1,
              });
            } else {
              gsap.set(flyingTextRef.current, { opacity: 0 });
            }
          } else {
            gsap.set("#static-plane", { opacity: 1 });
            gsap.set(planeRef.current, { opacity: 0 });
            gsap.set(flyingTextRef.current, { opacity: 0 });
          }

          journeyData.forEach((item, i) => {
            const textEl = journeyTextRefs.current[i];
            if (!textEl) return;
            const visibilityRange = 0.04;
            const distance = Math.abs(progress - item.progress);
            let opacity = 0;
            if (distance < visibilityRange) {
              opacity = 1 - distance / visibilityRange;
              const textPathPos = getPathPosition(item.progress);
              const x = (textPathPos.x - 445.572) * scaleX;
              const y = (textPathPos.y - 149.453) * scaleY;
              const sideOffset = window.innerWidth > 768 ? 200 : 120;
              const offsetX = item.side === "right" ? sideOffset : -sideOffset;
              gsap.to(textEl, {
                opacity: opacity,
                x: x + offsetX,
                y: y,
                scale: 0.8 + opacity * 0.2,
                duration: 0.3,
                ease: "power2.out",
              });
            } else {
              gsap.to(textEl, { opacity: 0, duration: 0.3 });
            }
          });
        },
      });

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "bottom+=100% top",
        pin: true,
        pinSpacing: false,
      });
    }
  }, [isLoading]);

  return (
    <>
      {isLoading && (
        <div className="flex items-center justify-center fixed inset-0 z-[1000] bg-violet-50">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-violet-500 animate-pulse"></div>
            <div className="w-3 h-3 rounded-full bg-violet-600 animate-pulse delay-200"></div>
            <div className="w-3 h-3 rounded-full bg-violet-700 animate-pulse delay-400"></div>
          </div>
        </div>
      )}

      <svg
        className="absolute opacity-0 pointer-events-none"
        width="0"
        height="0"
      >
        <path
          id="flight-path"
          d="M445.572 149.453C497.402 -36.4302 1005.7 -47.7057 1167.75 115.376C1329.8 278.457 -94.1691 330.837 283.522 577.846C661.213 824.856 1456.63 687.379 1298.1 930.784C1139.57 1174.19 -301.269 1371.35 58.0602 1651.26C417.39 1931.18 1449.58 2011.51 1167.75 2052.88C885.927 2094.26 732.331 2151.71 737.968 2147.81"
          stroke="transparent"
          fill="none"
        />
      </svg>

      <div
        ref={planeRef}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999] pointer-events-none"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          width="200"
          height="300"
          role="img"
          aria-label="Flying red paper plane"
          className="drop-shadow-lg"
        >
          <polygon points="50,2 6,98 42,88" fill="#ef4444" />
          <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
          <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
          <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
        </svg>
      </div>

      {journeyData.map((item, i) => (
        <div
          key={item.text}
          ref={(el) => (journeyTextRefs.current[i] = el)}
          className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[998] pointer-events-none ${
            item.side === "left" ? "text-right" : "text-left"
          }`}
          style={{
            transformOrigin:
              item.side === "left" ? "right center" : "left center",
          }}
        >
          <span className="bg-white/90 backdrop-blur-md px-5 py-3 rounded-full text-md md:text-lg font-semibold text-gray-800 shadow-xl border border-white/30">
            {item.text}
          </span>
        </div>
      ))}

      <div ref={heroRef} className="relative h-screen w-screen">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 overflow-hidden">
          <h1
            className="text-6xl md:text-8xl lg:text-[15rem] font-bold text-gray-800 flex items-center justify-center tracking-tight"
          >
            DRE
            <div className="flex items-center flex-col">
              <span className="inline-block mx-2 relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 100 100"
                  width="200"
                  height="300"
                  role="img"
                  aria-label="Red paper plane"
                  className="transition-opacity duration-500"
                  id="static-plane"
                >
                  <polygon points="50,2 6,98 42,88" fill="#ef4444" />
                  <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
                  <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
                  <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
                </svg>
              </span>
            
              <img ref={headingRef} src="/img/bulb.png" alt="Light bulb" />
            </div>
            MDESK
          </h1>
        </div>

        {imageData.map((image, i) => (
          <img
            key={image.id}
            ref={(el) => (imageRefs.current[i] = el)}
            src={getImageSrc(i)}
            alt={`Educational ${i + 1}`}
            className={`absolute object-cover rounded-xl shadow-2xl transform-gpu ${image.className}`}
            style={{
              transformOrigin: "center center"
            }}
            onLoad={handleImageLoad}
            onError={handleImageLoad}
          />
        ))}
      </div>

      {/* The rest of your page sections remain unchanged */}
      <div className="h-screen flex items-center justify-center"></div>

      {/* Section 2 - The A Letter with Animation */}
      <div className="a-letter-section h-screen flex items-center justify-center">
        <div ref={aLetterRef} className="pr-[40vh] pb-[20vh]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            width="200"
            height="300"
            role="img"
            aria-label="Flying red paper plane"
            className="drop-shadow-lg"
          >
            <polygon points="50,2 6,98 42,88" fill="#ef4444" />
            <polygon points="50,2 58,88 94,98" fill="#f43f5e" />
            <polygon points="50,2 58,88 50,100 42,88" fill="#dc2626" />
            <polygon points="42,88 58,88 50,100" fill="#b91c1c" />
          </svg>
        </div>
      </div>

      {/* --- NEW STUDENT JOURNEY PATH SECTION (NO LOOP) --- */}
      <div className="my-40 md:py-32">
        <div className="container mx-auto px-8 space-y-20 md:space-y-32">

            {/* --- Journey Path Section 1 --- */}
            <div 
                ref={journeySection1Ref}
                className="journey-section flex flex-col md:flex-row-reverse items-center gap-10 md:gap-20"
            >
                {/* Text Content */}
                <div className="md:w-1/2 text-center md:text-left">
                    <h3 className="journey-text text-4xl md:text-5xl font-bold text-gray-800 mb-4">Feeling Lost in Your Career Path?</h3>
                    <p className="journey-text text-lg md:text-xl text-gray-600 leading-relaxed">With endless options, choosing the right direction can be overwhelming. We're here to bring clarity to your confusion.</p>
                </div>

                {/* Image Content */}
                <div className="md:w-1/2">
                    <div className="journey-image aspect-video">
                        <img src="/img/girl.png" alt="Feeling Lost" className="w-full h-full object-cover"/>
                    </div>
                </div>
            </div>

            {/* --- Journey Path Section 2 --- */}
            <div 
                ref={journeySection2Ref}
                className="journey-section flex flex-col md:flex-row items-center gap-10 md:gap-20"
            >
                {/* Text Content */}
                <div className="md:w-1/2 text-center md:text-right">
                    <h3 className="journey-text text-4xl md:text-5xl font-bold text-gray-800 mb-4">Discover Your True Passion</h3>
                    <p className="journey-text text-lg md:text-xl text-gray-600 leading-relaxed">Our innovative tools help you explore your interests and strengths, revealing career paths you'll genuinely love.</p>
                </div>

                {/* Image Content */}
                <div className="md:w-1/2">
                    <div className="journey-image aspect-video">
                        <img src="/img/girl-2.png" alt="Discovering Passion" className="w-full h-full object-cover"/>
                    </div>
                </div>
            </div>

            {/* --- Journey Path Section 3 --- */}
            <div 
                ref={journeySection3Ref}
                className="journey-section flex flex-col md:flex-row-reverse items-center gap-10 md:gap-20"
            >
                {/* Text Content */}
                <div className="md:w-1/2 text-center md:text-left">
                    <h3 className="journey-text text-4xl md:text-5xl font-bold text-gray-800 mb-4">Chart a Clear Course to Success</h3>
                    <p className="journey-text text-lg md:text-xl text-gray-600 leading-relaxed">Once your passion is clear, we create a personalized step-by-step roadmap to guide you toward your dream job.</p>
                </div>

                {/* Image Content */}
                <div className="md:w-1/2">
                    <div className="journey-image rounded-2xl shadow-2xl overflow-hidden aspect-video">
                        <img src="/img/girl-3.jpg" alt="Charting a Course" className="w-full h-full object-cover"/>
                    </div>
                </div>
            </div>
            
        </div>
      </div>
    </>
  );
};

export default Hero;

  {/* <svg
                xmlns="http://www.w3.org/2000/svg"
                width="200"
                height="300"
                viewBox="0 0 408 612"
              >
                <image
                  href="data:image/png;base64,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"
                  height="632"
                  width="408"
                />
              </svg> */}