import { useState } from "react";
import heart from "./assets/heart.jpg";
import cat from  "./assets/cats.mp4";
import dancingcat from "./assets/dancing.mp4";
import angrycat from "./assets/angrycat.mp4";
import angry2 from "./assets/angry2.mp4";
import angry3 from "./assets/angry3.mp4";
import cry from "./assets/cry.mp4";

function App(){
  const [accepted, setAccepted] = useState(false);
  
  const [yesPositions, setYesPositions] = useState({top: '77%', left: '55%'});
  // const [noPositions, setNoPositions] = useState({top: '52%', left: '60%'});

  const videos= [cat, angrycat,angry2, angry3, cry];
  const messages=[
    "Will you be my Valentine? 🥰",
    "Are you sure you don't want to be my valentine? 🥺",
    "Please say yes!",
    "Stop pressing no!",
    "fine, I will cry... 😢"
  ]
  const [videoIndex,setVideoIndex] = useState(0);

  const MoveChange = (setPos) => {
    setPos({
      top: `${Math.floor(Math.random() * 80)}%`,
      left: `${Math.floor(Math.random() * 80)}%`
    });
    setVideoIndex((prevIndex) => (prevIndex<videos.length - 1 ? prevIndex + 1 : prevIndex) );

  };
  return(
    <div className =" min-h-screen flex-col items-center bg-pink-500 pt-24 "
    style={{
      backgroundImage:`url(${heart})`,
      backgroundSize:'300px',
      backgroundPosition:'center',
    }}>
      {!accepted ? (
      <>
      <div className="relative  flex justify-center items-center  ">
       <div className="bg-white rounded-lg p-8 flex flex-col items-center">
        <video
        key={videoIndex}
        src={videos[videoIndex]}
        autoPlay
        loop
        muted
        playsInline
        className="w-40 h-40 mb-6 object-cover"
      />
      <h1 className="text-4xl font-bold mb-10 ">{messages[videoIndex]}</h1>
      <button 
      onClick={()=> setAccepted(true)}
      className="p-4 bg-green-500 text-white font-bold transition-shadow hover:shadow-lg transition-transform hover:scale-105 rounded-sm">
        Yes
      </button>
      <button 
      style={yesPositions}
      onMouseEnter={() => {MoveChange(setYesPositions)}}
        className="absolute p-4 bg-red-500 text-white font-bold rounded-sm">
          NO
        </button>
        {/* <button
          style={noPositions}
          onMouseEnter={() => MoveButton(setNoPositions)}
          className="absolute p-4 bg-green-500 text-white font-bold">
          Maybe
        </button> */}
        </div>
       </div>
    </>
      ):(
        <div className="flex min-h-screen justify-center items-center ">
          <video src={dancingcat}
          autoPlay
          loop
          muted
          playsInline
          className="w-100px mb-6"
          />
          <h1 className="text-4xl font-bold mb-10">YAYYYY 💕 You said YES!</h1>
        </div>
      )}
    </div>
  );
}

export default App;