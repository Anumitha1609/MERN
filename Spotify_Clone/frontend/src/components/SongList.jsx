import axios from "axios";
import { useEffect, useState } from "react";

function SongList({ setCurrentSong }) {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/songs")
      .then(res => setSongs(res.data));
  }, []);

  return (
    <div>
      {songs.map(song => (
        <div key={song._id} onClick={() => setCurrentSong(song)}>
          <img src={song.image} width="50" />
          <p>{song.title} - {song.artist}</p>
        </div>
      ))}
    </div>
  );
}

export default SongList;
