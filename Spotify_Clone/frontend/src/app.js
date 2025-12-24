import NavbarList from "./components/NavbarList";
import SongList from "./components/SongList";
import Player from "./components/Player";
import { useState } from "react";

function App() {
  const [currentSong, setCurrentSong] = useState(null);

  return (
    <div style={{ display: "flex" }}>
      <NavbarList />

      <div style={{ flex: 1, padding: "20px" }}>
        <SongList setCurrentSong={setCurrentSong} />
        <Player song={currentSong} />
      </div>
    </div>
  );
}

export default App;
