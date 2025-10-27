
import { useContext } from "react";
import "./App.css";
import Display from "./Components/Display";
import Player from "./Components/Player";
import SideBar from "./Components/SideBar";
import { PlayerContext } from "./context/PlayerContext";

function App() {
  const {audioRef,track,songData} = useContext(PlayerContext);
  return (
    <div className="h-screen bg-black">
      {
        songData.length !== 0
        ? <>
          <div className="h-[90%] flex">
        <SideBar />
        <Display/>
      </div>
      <Player/>
        </> :null
      }
      
      <audio ref={audioRef} src={track ? track.file : ""} preload="auto"></audio>
    </div>
  );
}

export default App;
