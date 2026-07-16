const drinks = [
  {
    id: 1,
    title: "shugar berry rush",
    text: "Shugar Berry Rush delivers a bold burst of ripe strawberries with a smooth, refreshing finish.",
    image: "/images/berry.png",
    alt: "berry flavor",
    decoration: [
      {
        image: "/images/strawberry.png",
        alt: "whole strawberry",
        className:
          "absolute w-20 sm:w-30 md:w-40 -left-12 sm:-left-20 md:-left-26 bottom-14 sm:bottom-20 md:bottom-36 scale-x-[-1] rotate-[-20deg] z-10 leftFruit",
      },
      {
        image: "/images/strawberrySlice.png",
        alt: "siced strawberry",
        className:
          "absolute w-20 sm:w-30 md:w-40 -right-[32px] sm:-right-[50px] md:-right-[48px] -top-[20px] sm:top-[-38px] md:top-[-48px] transform rotate-[70deg] rightFruit",
      },
      {
        image: "/images/leaf.png",
        alt: "Leaf",
        className: "absolute w-14 sm:w-20 md:w-30 -right-8 sm:-right-14 bottom-5 sm:bottom-7 md:bottom-20 leaf",
      },
    ],
    bg: "#C92A3E",
  },
  {
    id: 2,
    title: "shugar citrus pop",
    text: "Shugar Citrus Pop delivers a bright citrus notes that sparkle with every crisp, fizzy sip.",
    image: "/images/citrus.png",
    alt: "citrus flavor",
    decoration: [
      {
        image: "/images/lemon.png",
        alt: "lemon fruit",
        className:
          "absolute w-20 sm:w-30 md:w-40 -left-12 sm:-left-20 md:-left-26 bottom-14 sm:bottom-20 md:bottom-36 scale-x-[-1] rotate-[-20deg] z-10 leftFruit",
      },
        {
        image: "/images/lemon.png",
        alt: "lemon fruit",
        className:
          "absolute w-20 sm:w-30 md:w-40 -right-[32px] sm:-right-[50px] md:-right-[48px] -top-[20px] sm:top-[-38px] md:top-[-48px] transform rotate-[70deg] rightFruit",
      },
      {
        image: "/images/leaf.png",
        alt: "Leaf",
        className: "absolute w-14 sm:w-20 md:w-30 -right-8 sm:-right-14 bottom-5 sm:bottom-7 md:bottom-20 leaf",
      },
    ],
    bg: "#9AB840",
  },
  {
    id: 3,
    title: "shugar coco chill",
    text: "Shugar Berry Rush delivers a bold burst of ripe strawberries with a smooth, refreshing finish.",
    image: "/images/coco.png",
    alt: "coconut flavor",
    decoration: [
      {
        image: "/images/coconut.png",
        alt: "coconut fruit",
        className:
          "absolute w-20 sm:w-30 md:w-40 -left-12 sm:-left-20 md:-left-26 bottom-14 sm:bottom-20 md:bottom-36 scale-x-[-1] rotate-[-20deg] z-10 leftFruit",
      },
      {
        image: "/images/coconut.png",
        alt: "coconut fruit",
        className:
          "absolute w-20 sm:w-30 md:w-40 -right-[32px] sm:-right-[50px] md:-right-[48px] -top-[20px] sm:top-[-38px] md:top-[-48px] transform rotate-[70deg] rightFruit",
      },
      {
        image: "/images/leaf.png",
        alt: "Leaf",
        className: "absolute w-14 sm:w-20 md:w-30 -right-8 sm:-right-14 bottom-5 sm:bottom-7 md:bottom-20 leaf",
      },
    ],

    bg: "#8B6B4F",
  },
  {
    id: 4,
    title: "shugar midnight grape",
    text: "Shugar Midnight Chill delivers a deep grape flavor with a rich, and mysteriously smooth edge.",
    image: "/images/midnight.png",
    alt: "grape flavor",
    decoration: [
      {
        image: "/images/grape-1.png",
        alt: "grape fruit",
        className: 
          "absolute w-20 sm:w-30 md:w-40 -left-12 sm:-left-20 md:-left-26 bottom-14 sm:bottom-20 md:bottom-36 scale-x-[-1] rotate-[-20deg] z-10 leftFruit",
      },
      {
        image: "/images/grape-2.png",
        alt: "grape fruit",
        className:
        "absolute w-20 sm:w-30 md:w-40 -right-[32px] sm:-right-[50px] md:-right-[48px] -top-[20px] sm:top-[-38px] md:top-[-48px] transform rotate-[70deg] rightFruit",
      },
      {
        image: "/images/leaf.png",
        alt: "Leaf",
        className: "absolute w-14 sm:w-20 md:w-30 -right-8 sm:-right-14 bottom-5 sm:bottom-7 md:bottom-20 leaf",
      },
    ],
    bg: "#4B2E83",
  },
];

export default drinks;
