import {ScrollTrigger, SplitText} from "gsap/all"
import { useState } from "react";
import Navbar from "./components/Navbar";
import Title from "./components/Title";
import Can from "./components/Can";
import drinks from "../constant";
import gsap from "gsap/gsap-core.js";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  const [selectFlavor, setSelectFlavor] = useState(drinks[0]);

  return (
    <main>
      <div className="nav-container">
        <Navbar />
      </div>
      <section className="content-container flex-1 mt-12 sm:mt-4 ">
        <div className="relative flex lg:flex-row flex-col-reverse items-center h-full gap-2">
          <Title
            drinks={drinks}
            selectFlavor={selectFlavor}
            setSelectFlavor={setSelectFlavor}
          />
          <Can 
           selectFlavor={selectFlavor}
          />
        </div>
      </section>
    </main>
  );
};

export default App;
