function Player({ song }) {
  if (!song) return <p>Select a song</p>;

  return (
    <div>
      <h3>{song.title}</h3>
      <audio controls src={song.audio}></audio>
    </div>
  );
}

export default Player;
