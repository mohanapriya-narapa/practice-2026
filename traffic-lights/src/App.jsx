
import './App.css'
import TrafficLight from './Components/TrafficLight'
const lightRules = {
    red: { delay: 3000, next: "green" },
    yellow: { delay: 1000, next: "red" },
    green: { delay: 3000, next: "yellow" }
};
function App() {


  return (
    <>
      <TrafficLight lightRules={lightRules}/>

    </>
  )
  
}

export default App
