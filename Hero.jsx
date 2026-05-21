import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText, ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

import outputVideo from "../Source/videos/output.mp4";
import leftLeaf from "../Source/images/hero-left-leaf.jpg";
import rightLeaf from "../Source/images/hero-right-leaf.jpg";

const Hero = () => {
  const videoRef = useRef();
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    gsap.registerPlugin(SplitText, ScrollTrigger);

    const heroSplit = new SplitText(".title", { type: "chars, words" });
    const paragraphSplit = new SplitText(".subtitle", { type: "lines" });

    heroSplit.chars.forEach((char) => char.classList.add("text-gradient"));

    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.05,
    });

    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
      stagger: 0.1,
      delay: 1,
    });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(".right-leaf", { y: 200 }, 0)
      .to(".left-leaf", { y: -200 }, 0);

    const startValue = isMobile ? "top 50%" : "center 60%";
    const endValue = isMobile ? "120% top" : "bottom top";

    const video = videoRef.current;

    if (video) {
      let initialized = false;

      const setupVideoAnimation = () => {
        if (initialized) return;
        initialized = true;

        gsap.timeline({
          scrollTrigger: {
            trigger: ".video",
            start: startValue,
            end: endValue,
            scrub: true,
            pin: true,
            onUpdate: (self) => {
              if (video.duration) {
                video.currentTime = video.duration * self.progress;
              }
            },
          },
        });
      };

      if (video.readyState >= 1) {
        setupVideoAnimation();
      } else {
        video.addEventListener("loadedmetadata", setupVideoAnimation);
        return () => {
          video.removeEventListener("loadedmetadata", setupVideoAnimation);
        };
      }
    }
  }, [isMobile]);

  return (
    <section id="hero" className="hero relative overflow-hidden">
      {/* Background Video */}
      <div className="video absolute inset-0 z-0">
        <video
          ref={videoRef}
          src={outputVideo}
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
          onLoadedMetadata={() =>
            console.log("✅ Video loaded, duration:", videoRef.current.duration)
          }
          onError={(e) => console.log("❌ Video error:", e.nativeEvent)}
        />
        <p className="absolute bottom-3 right-3 text-xl md:text-2xl font-modern-negra drop-shadow-md tracking-wide px-3 py-1 rounded-lg z-10">
          Sip & Enjoy the Vibe of the Season with exclusive <br /> offers with
          your buddies✨
        </p>
      </div>

      {/* Title */}
      <h6 className="title relative z-10">MOJITO</h6>

      <img src={leftLeaf} alt="left-leaf" className="left-leaf absolute z-10" />
      <img src={rightLeaf} alt="right-leaf" className="right-leaf absolute z-10" />

      {/* Content */}
      <div className="body relative z-10">
        <div className="content">
          <div className="view-cocktails mt-6">
            <p className="subtitle">
              Imagine a cool breeze in a glass—this mojito is a crisp,
              refreshing cocktail where every sip is a burst of citrus and fresh
              herbs.
            </p>
            <a href="#cocktails" className="inline-block mt-4 underline">
              View Cocktails
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;