// src/hooks/useLocoScroll.js

import { useEffect } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css'; // Import the CSS

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';

gsap.registerPlugin(ScrollTrigger);

export default function useLocoScroll(start) {
  useEffect(() => {
    if (!start) return;

    const scrollEl = document.querySelector('#main-container');

    if (!scrollEl) {
      console.warn("Locomotive Scroll container not found. Make sure you have an element with id='main-container'");
      return;
    }

    const locoScroll = new LocomotiveScroll({
      el: scrollEl,
      smooth: true,
      // You can add other options here
    });

    // This is the magic part!
    // We tell ScrollTrigger to use Locomotive Scroll's methods for scrolling.
    ScrollTrigger.scrollerProxy(scrollEl, {
      scrollTop(value) {
        return arguments.length
          ? locoScroll.scrollTo(value, { duration: 0, disableLerp: true })
          : locoScroll.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
      pinType: scrollEl.style.transform ? "transform" : "fixed",
    });

    // --- Syncing GSAP and Locomotive Scroll ---

    // When Locomotive Scroll scrolls, we update ScrollTrigger
    locoScroll.on('scroll', ScrollTrigger.update);

    // When the window updates (e.g., resizes), we should refresh ScrollTrigger and then update LocomotiveScroll.
    ScrollTrigger.addEventListener('refresh', () => locoScroll.update());
    
    // After everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
    ScrollTrigger.refresh();


    // --- Cleanup ---
    return () => {
      locoScroll.destroy();
      ScrollTrigger.removeEventListener('refresh', () => locoScroll.update());
    };
  }, [start]);
}