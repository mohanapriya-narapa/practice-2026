import {useState, useEffect} from 'react';
import Light from './Light';
export default function TrafficLight({lightRules}){
    const [color,setColor]=useState("red");
    const [isActive, setIsActive]=useState(true);
    useEffect(()=>{setTimeout(()=>{setColor(lightRules[color].next)}, lightRules[color].delay)}, [color, lightRules]);
    return <Light 
    color={color}
    isActive={isActive}
    >

    </Light>;
}
