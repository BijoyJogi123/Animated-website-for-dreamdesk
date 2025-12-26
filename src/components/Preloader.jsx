// src/components/Preloader.jsx

import React, { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

// We use the same video data from before
const videoData = [
    { id: 1, className: "w-[30%] right-[24%] bottom-[15%] z-[12]" },
    { id: 2, className: "w-[22%] left-[21%] bottom-[29%] z-[4]" },
    { id: 3, className: "w-[15%] top-[7%] left-[34%] z-[3]" },
    { id: 4, className: "w-[23%] top-[12%] left-[52%] z-[3]" },
    { id: 5, className: "w-[25%] bottom-[10%] z-[3]" },
    { id: 6, className: "w-[17%] right-[28%] z-[2]" },
    { id: 7, className: "w-[17%] bottom-[21%] z-[1]" },
];

// The Preloader component accepts a function prop to call when its animation is done
const Preloader = ({ onAnimationComplete }) => {
    const preloaderRef = useRef(null);
    const videoRefs = useRef([]);
    const logoRef = useRef(null);

    const getVideoSrc = (index) => `videos/hero-${(index % 3) + 1}.mp4`;

    useGSAP(() => {
        const tl = gsap.timeline({
            // When this whole timeline completes, call the function passed in props
            onComplete: () => {
                if (onAnimationComplete) {
                    onAnimationComplete();
                }
            },
        });

        // 1. Animate the "FRESH" and "THNK" text into view
        tl.from(".logo-text", {
            y: "110%",
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
        });

        // 2. Animate the SVG swoosh to "draw" itself
        // We do this by animating the stroke-dashoffset from its full length to 0
        tl.from("#swoosh-path", {
            strokeDashoffset: 350, // This value should be the path length
            duration: 1.2,
            ease: "power2.inOut",
        }, "-=0.5");

        // 3. Make the lightbulb appear and "glow"
        tl.fromTo("#light-bulb", 
            { scale: 0, opacity: 0 }, 
            {
                scale: 1,
                opacity: 1,
                duration: 0.5,
                ease: "back.out(1.7)",
                // A simple glow effect using drop-shadow
                filter: "drop-shadow(0 0 15px rgba(255, 230, 150, 0.8))",
            },
        "-=0.8");

        // 4. Animate the videos flying out from the center (your original animation)
        tl.from(videoRefs.current, {
            scale: 0,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            stagger: 0.1,
        }, "-=0.5");

        // 5. Finally, fade out the entire preloader screen to reveal the site
        tl.to(preloaderRef.current, {
            opacity: 0,
            duration: 0.8,
            ease: "power2.inOut",
            delay: 0.5, // A small pause before fading out
        });
    }, []);

    return (
        <div ref={preloaderRef} className="fixed inset-0 z-[100] flex-center bg-[#151519] overflow-hidden">
            {/* The videos in the background */}
            {videoData.map((video, i) => (
                <video
                    key={video.id}
                    ref={(el) => (videoRefs.current[i] = el)}
                    src={getVideoSrc(i)}
                    className={`absolute object-cover ${video.className}`}
                    autoPlay loop muted playsInline
                />
            ))}

            {/* The recreated logo */}
            <div ref={logoRef} className="relative z-20 flex items-center justify-center text-white text-6xl md:text-8xl lg:text-9xl font-bold special-font">
                <div className="overflow-hidden"><div className="logo-text">FRESH</div></div>
                
                {/* SVG for the Swoosh and Lightbulb */}
                <div className="relative h-[1em] w-[0.6em] mx-1">
                    <svg viewBox="0 0 60 100" className="absolute inset-0 w-full h-full overflow-visible">
                        {/* The red swoosh path. We set stroke-dasharray to its length for the animation */}
                        <path
                            id="swoosh-path"
                            d="M 30,95 C 50,75 65,40 30,0"
                            stroke="#E53E3E" // A red color
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="round"
                            style={{ strokeDasharray: 350, strokeDashoffset: 0 }}
                        />
                        {/* The lightbulb icon */}
                        <g id="light-bulb" transform="translate(20, 70) scale(0.04)">
                            <path fill="#F6E05E" d="M255.9,204.1c0,28.1-22.8,51-51,51s-51-22.8-51-51c0-22.9,15.1-42.3,35.7-48.4V128c0-8.5,6.8-15.3,15.3-15.3
                            s15.3,6.8,15.3,15.3v27.7C240.8,161.8,255.9,181.2,255.9,204.1z M170.1,229.5h71.4c-4.3,12.7-16.1,22.1-30.4,22.9
                            C196.3,252.4,179.9,242.2,170.1,229.5z M204.8,25.5C124.9,25.5,61.2,89.2,61.2,169.1c0,35.6,13.2,68,35.7,92.8h215.8
                            c22.5-24.8,35.7-57.2,35.7-92.8C348.4,89.2,284.7,25.5,204.8,25.5z"/>
                        </g>
                    </svg>
                </div>
                
                <div className="overflow-hidden"><div className="logo-text">THNK</div></div>
            </div>
        </div>
    );
};

export default Preloader;