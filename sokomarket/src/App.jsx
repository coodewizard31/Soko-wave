import { useState } from "react";
import Logo from "./components/Logo";
import SearchBar from "./components/SearchBar";
import TutorialVideo from "./components/TutorialVideo";
import "./App.css";

function App() {
  const [searchText, setSearchText] = useState("");

  return (
    <div>
      <Logo />
      <SearchBar value={searchText} onChange={setSearchText} />
      <TutorialVideo />
    </div>
  );
}

export default App;