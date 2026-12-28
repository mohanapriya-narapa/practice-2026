import {useState} from 'react'
import TaskInput from './TaskInput.jsx';
import TaskItem from './TaskItem.jsx';
export default function TodoList(){
    const [task,setTasks]=useState([]);
function onAddTask(text){
  setTasks(currentTasks=>{
    const newTask={
        id:currentTasks.length+1,
        text,
        completed:false
    };
    return[...currentTasks,newTask];
  });
}
function toggleTask(id){
  setTasks(currentTasks=>{
    return currentTasks.map(task=>{
      if(task.id===id){
        return {...task, completed:!task.completed};
      }
      return task;
    });
  });
}
    return (
        <div>
<TaskInput onAddTask={onAddTask}>


</TaskInput>
<ul>
{task.map(task=>(
    <TaskItem key={task.id} task={task} onToggle={toggleTask}>

    </TaskItem>
))}
</ul>
        </div>
    )
}