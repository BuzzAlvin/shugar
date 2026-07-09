import { LuArrowRight } from "react-icons/lu";
import Star from "./Star";
import Inventory from "./Inventory";

const Title = ({ drinks, selectFlavor, setSelectFlavor }) => {
  return (
    <div className="title flex flex-col w-1/2">
      <div>
        <Star />
      </div>
      <div>
        <h1>shugar midnight grape</h1>
        <p>
          Shugar Citrus Pop delivers a bright citrus notes that sparkle with
          every crisp, fizzy sip.
        </p>
      </div>
      <div className="flex justify-between w-75">
        <div className="bg-white/35 py-1 px-1 rounded-full">
          <button className="order">
            Order Now
            <span>
              <LuArrowRight />
            </span>
          </button>
        </div>
        <button className="underline underline-offset-8">
          See all Flavours
        </button>
      </div>
      <div className="mt-10 flex gap-8">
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
