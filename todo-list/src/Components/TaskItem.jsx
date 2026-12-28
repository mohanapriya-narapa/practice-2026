export default function TaskItem({task, onToggle}){

return(
<li>
<input type="checkbox" checked={task.completed} onChange={()=>onToggle(task.id)}>
</input>
{
    task.text
}
</li>
);
}