
import './App.css';
import { useState } from 'react';
import FileFolder from './Components/FileFolder';
const rootFolder = {
    id: "project",
    name: "project",
    type: "folder",
    children: [
        {
            id: "src",
            name: "src",
            type: "folder",
            children: [
                { id: "app-js", name: "App.js", type: "file" },
                {
                    id: "public",
                    name: "public",
                    type: "folder",
                    children: [
                        { id: "logo-png", name: "logo.png", type: "file" }
                    ]
                }
            ]
        },
        { id: "package-json", name: "package.json", type: "file" }
    ]
};
function App() {
  const [openFileIds, setOpenFileIds]= useState([]);
  function toggleFolder(id){
    setOpenFileIds(currentIds => {
if(currentIds.includes(id)){
  return currentIds.filter(folderId=>folderId!==id);
}
return [...currentIds, id];
    })
  }
  return (
    <div className="App">
      <h1> Folder Tree</h1>
    <FileFolder rootFolder={rootFolder} openFileIds={openFileIds} onToggle={toggleFolder}>

    </FileFolder>
    </div>
  );
}

export default App;
