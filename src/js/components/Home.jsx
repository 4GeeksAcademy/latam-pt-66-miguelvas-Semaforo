import React, { useState } from "react";

const Home = () => {
    const [color, setColor] = useState("");
    const colors = ["red", "yellow", "green"];

    const handleRandomColor = () => {

        const coloresDisponibles = colors.filter(colorEvaluado => colorEvaluado	 !== color);
        const randomIndex = Math.floor(Math.random() * coloresDisponibles.length);
        setColor(coloresDisponibles[randomIndex]);
    };

    return (
        <div className="d-flex flex-column align-items-center justify-content-center gap-1 vh-100">
            <div className="bg-dark d-flex flex-column align-items-center justify-content-around gap-3" style={{width: "150px", height: "400px"}}>
                <div className={`rounded-circle p-5 border border-danger ${color === "red" ? "bg-danger" : ""}`} 
                     role="button" onClick={() => setColor("red")}></div>
                
                <div className={`rounded-circle p-5 border border-warning ${color === "yellow" ? "bg-warning" : ""}`} 
                     role="button" onClick={() => setColor("yellow")}></div>
                
                <div className={`rounded-circle p-5 border border-success ${color === "green" ? "bg-success" : ""}`} 
                     role="button" onClick={() => setColor("green")}></div>
            </div>
            
            <button className="mt-3" onClick={handleRandomColor}>
                Change Color
            </button>
        </div>
    );
};

export default Home;