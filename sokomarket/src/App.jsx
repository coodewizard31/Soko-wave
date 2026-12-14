import { useState } from "react";
import Logo from "./components/Logo";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [searchText, setSearchText] = useState("");

  return (
    <div>
      <Logo />
      <SearchBar value={searchText} onChange={setSearchText} />
    </div>
  );
}

export default App;