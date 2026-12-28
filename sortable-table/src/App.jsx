
import './App.css'
import ReactSortableTable from './Components/react-sortable-table'
function App() {
const products = [
    { id: 1, name: "Keyboard", price: 50 },
    { id: 2, name: "Mouse", price: 25 },
    { id: 3, name: "Monitor", price: 150 }
];
  return (
    <>
    <ReactSortableTable products={products}>
    </ReactSortableTable> 
    </>
  )
}

export default App
