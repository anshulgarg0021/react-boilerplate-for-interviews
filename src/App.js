import logo from "./logo.svg";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const innitialData = [
    { id: 1, color: "red", isVisible: true },
    { id: 2, color: "yellow", isVisible: false },
    { id: 3, color: "green", isVisible: false },
  ];
  const [lightState, setLightStage] = useState(innitialData);
  const [visibleLightIndex, setVibleLighIndex] = useState(0);

  useEffect(() => {
  const interval =  setInterval(() => {
      setVibleLighIndex((prev) => {
        let newIndex = prev + 1;
        newIndex =newIndex%3;
        // if(newIndex===0){
        //   newIndex=3;
        // }
        console.log("entered setInterval", newIndex);
        return newIndex;
      });
    }, 1000);

    return ()=>clearInterval(interval);
  }, []);

  return (
    <div className="traffic-light">
      <div className="light-head">
        {lightState.map((light, index) => {
          return (
            <div
              key={light.id}
              className={`${
                index === visibleLightIndex ? `light-${light.color}` : ""
              } single-light`}
            >
              {light.id}
            </div>
          );
        })}
      </div>
      <div className="light-body"></div>
    </div>
  );
}

export default App;
