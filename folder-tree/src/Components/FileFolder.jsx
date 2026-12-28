export default function FileFolder({rootFolder, openFileIds, onToggle}){
    if(rootFolder.type==="file")
    {
        return <div> {rootFolder.name}</div>
    }
    const isOpen=openFileIds.includes(rootFolder.id);
    return(
    <>
{
   
    <div>
        <button type="button" onClick={()=>onToggle(rootFolder.id)}>
{isOpen?"<":">"} {rootFolder.name}
        </button>
        {
            isOpen&& (
                <div style={{ marginLeft: 20 }}>
{
    rootFolder.children.map(child=>(
        <FileFolder key={child.id} rootFolder={child} openFileIds={openFileIds} onToggle={onToggle}>

        </FileFolder>
    ))
}
                </div>
            )
        }
    </div>
}
    </>)
}