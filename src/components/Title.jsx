import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";
import { LuArrowRight } from "react-icons/lu";
import Star from "./Star";
import Inventory from "./Inventory";

const Title = ({ drinks, selectFlavor, setSelectFlavor }) => {
  useGSAP(() => {
    const splitTitle = SplitText.create(".title h1", { type: "words" });
    const splitText = SplitText.create(".title p", { type: "lines" });
    const timelineCta = gsap.timeline();
    //title animate
    gsap.from(splitTitle.words, {
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
    });

    //text animate
    gsap.from(splitText.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 0.5,
      stagger: 0.6,
      delay: 1,
    });
    //CTA container
    timelineCta.from(".title-cta", {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: "power2.out",
      delay: 1.5,
    });

    return () => {
  splitTitle.revert();
  splitText.revert();
};
  }, [selectFlavor]);

  return (
    <div className="title flex items-center flex-col w-full mx-auto lg:items-start w-full lg:w-1/2 mt-5">
      <div className="star">
        <Star selectFlavor={selectFlavor} />
      </div>
      <div className="title-container">
        <h1>{selectFlavor.title}</h1>
        <p>{selectFlavor.text}</p>
      </div>
      <div className="flex justify-between max-w-68 md:max-w-75 w-full title-cta">
        <div className="bg-white/35 py-1 px-1 rounded-full">
          <button className="order">
            Order Now
            <span>
              <LuArrowRight />
            </span>
          </button>
        </div>
        <button className="underline underline-offset-8 text-xs sm:text-sm md:text-base">
          See all Flavours
        </button>
      </div>
      <div className="mt-6 sm:mt-8 lg:mt-10 flex sm:gap-2.5 md:gap-4 lg:gap-6">
        {drinks.map((flavor) => (
          <Inventory
            key={flavor.id}
            flavor={flavor}
            selectFlavor={selectFlavor}
            setSelectFlavor={setSelectFlavor}
          />
        ))}
      </div>
    </div>
  );
};

export default Title;
