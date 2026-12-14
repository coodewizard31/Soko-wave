import { useState } from "react";
import { categories } from "./data";
import Logo from "./components/Logo";
import SearchBar from "./components/SearchBar";
import TutorialVideo from "./components/TutorialVideo";
import Wheel from "./components/Wheel";
import "./App.css";

function App() {
  const [searchText, setSearchText] = useState("");
  const [active, setActive] = useState(0); // item in the middle of the wheel
  const [selected, setSelected] = useState(0); // item that was tapped

  return (
    <div>
      <Logo />
      <SearchBar value={searchText} onChange={setSearchText} />
      <TutorialVideo />

      <div className="layout">
        <div className="left-column">
          <Wheel
            categories={categories}
            active={active}
            setActive={setActive}
            onSelect={setSelected}
          />
        </div>

        {/* temporary line, we remove it when we add the card */}
        <p>Selected: {categories[selected].name}</p>
      </div>
    </div>
  );
}

export default App;