import { useState } from 'react'
import './section.css'
export default function Section(){
    let [color1,setColor1 ]=useState("black")
    // let color1 = "black"

    function redColor(){
        // color1 = "red"
        setColor1("red")
        console.log(color1)
    }
     function greenColor(){
        // color1 = "green"
        setColor1("green")
        console.log(color1)
    }
     function yellowColor(){
        // color1 = "yellow"
        setColor1("yellow")
        console.log(color1)
    }
     function blueColor(){
        // color1 = "blue"
        setColor1("blue")
        console.log(color1)
    }
    return(
        <div>
            <div className="box" style={{backgroundColor:color1}}>

            </div>
            <button onClick={redColor}>red</button>
            <button onClick={greenColor}>green</button>
            <button onClick={yellowColor}>yellow</button>
            <button onClick={blueColor}>blue</button>

        </div>
    )
}