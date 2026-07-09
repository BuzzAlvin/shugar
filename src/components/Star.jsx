import { LuStar } from "react-icons/lu"

const Star = () => {
    const rating = 4; //Total number of star

  return (
    <div className="flex">
      {[...Array(5)].map((_, index) => {

        const filled = index < rating;

        return (
            <LuStar 
            key={index}
            size={24}
            className={`${filled ? "text-amber-400 fill-amber-400" 
                : "text-gray-300 fill-gray-100"}`}
            />
        )
      })}
    </div>
  )
}

export default Star
