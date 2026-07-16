import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { LuStar } from "react-icons/lu"

const Star = ({selectFlavor}) => {

useGSAP(() => {
  gsap.fromTo(".star", {
      opacity: 0,
      scale: 0,
    },
    {
      opacity: 1,
      scale: 1,
      duration: 0.4,
      stagger: 0.08,
      ease: "back.out(2)",
    }
  );
}, [selectFlavor]);

    const rating = 4; //Total number of star

  return (
    <div className="flex">
      {[...Array(5)].map((_, index) => {

        const filled = index < rating;

        return (
            <LuStar 
            key={index}
            className={`star text-base sm:text-lg md:tex-xl lg:text-2xl ${filled ? "text-amber-400 fill-amber-400" 
                : "text-gray-300 fill-gray-100"}`}
            />
        )
      })}
    </div>
  )
}

export default Star
