import { useState } from "react";
import Navbar from "./components/Navbar";
import Title from "./components/Title";
import Can from "./components/Can";
import drinks from "../constant";

const App = () => {
  const [selectFlavor, setSelectFlavor] = useState(drinks[0]);

  return (
    <main className="bg-green-500">
      <div className="nav-container">
        <Navbar />
      </div>
      <section className="content-container flex-1">
        <div className="relative flex h-full">
          <Title
            drinks={drinks}
            selectFlavor={selectFlavor}
            setSelectFlavor={setSelectFlavor}
          />
          <Can 
           selectFlavor={selectFlavor}
            setSelectFlavor={setSelectFlavor}
          />
        </div>
      </section>
    </main>
  );
};

export default App;
