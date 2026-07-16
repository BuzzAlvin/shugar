import React from "react";

const Inventory = ({ flavor, selectFlavor, setSelectFlavor }) => {
  const selected = selectFlavor.id === flavor.id;

  return (
    <div
      onClick={() => setSelectFlavor(flavor)}
      className="relative w-14 md:w-16 lg:w-18 md:h-24 lg:h-28 cursor-pointer"
    >
      <div
        className={`absolute bg-white/30 left-0 right-0 bottom-0 rounded-2xl transition-all ${selected ? "h-1/2" : "h-full"} `}

      />
      <img
        src={flavor.image}
        alt={flavor.alt}
        className="w-10 md:w-12 lg:w-14 absolute top-2 left-2 z-[1]"
      />
    </div>
  );
};

export default Inventory;
