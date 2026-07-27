import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Can = ({ selectFlavor }) => {
  useGSAP(() => {
    const timeline = gsap.timeline({ repeat: -1, yoyo: true });

    //background transition
    gsap.to("main", {
      backgroundColor: selectFlavor.bg,
      duration: 0.4,
      ease: "power2.inOut",
    });

    //Run when flavor changes
    gsap.fromTo(
      "#can",
      {
        x: 400,
      },
      {
        x: 0,
        duration: 0.7,
        ease: "power3.out",
      },
    );

    gsap.to(".glow", {
      scale: 0.6,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    timeline
      .fromTo(
        ".leftFruit, .rightFruit",
        {
          y: 0,
        },
        {
          y: -8,
          yoyo: true,
          repeat: -1,
          duration: 0.8,
          ease: "sine.inOut",
        },
      )
      .fromTo(
        ".leaf",
        {
          y: 0,
        },
        {
          y: 8,
          yoyo: true,
          repeat: -1,
          duration: 1.5,
          ease: "power1.inOut",
          stagger: {
            amount: 1,
          },
        },
      );
  }, [selectFlavor]);
  return (
    <div className="relative flex justify-center w-full lg:w-1/2">
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-3xl z-0 glow" />
      <div
        className="relative w-40 sm:w-[200px] sm:h-[350px] md:w-[320px] md:h-[520px]"
        id="can"
      >
        <img
          src={selectFlavor.image}
          alt={selectFlavor.alt}
          className="relative 
         z-1 w-40 sm:w-[200px] sm:h-[350px] md:w-[300px] md:h-[480px]"
        />

        {selectFlavor.decoration.map((item, index) => (
/*           <div key={index}>
            <div
              className={` absolute
        w-12 sm:w-16 md:w-20
        h-3 sm:h-4
        bg-black/20
        blur-md
        rounded-full
        z-0
        ${item.className}`}
            /> */
            <img
              key={index}
              src={item.image}
              alt={item.alt}
              className={` ${item.className} drop-shadow-[0_15px_10px_rgba(0,0,0,0.55)]`}
            />

        ))}
      </div>
    </div>
  );
};

export default Can;
