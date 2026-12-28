import {useState} from 'react'
export default function TaskInput({onAddTask}){
const [text,setText]=useState("");
function handleAdd(){
    const task=text.trim();
    if(task==="")return;
    onAddTask(task);
    setText("");
}
return (
<div>
    <input value={text} onChange={e=>setText(e.target.value)}>
    </input>
    <button onClick={handleAdd}>Add
    </button>
</div>
);

}