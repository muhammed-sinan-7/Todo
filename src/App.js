
import { useState } from 'react';
import './App.css';

function App() {
  const [tasks,setTasks]= useState([]);
  const [newtask,setNewtask]=useState('');

const addTask = (e)=>{
  e.preventDefault();
  if(newtask.trim()!==''){
    setTasks([...tasks,newtask]);
    setNewtask('');
  }
}

const deleteTask=(index)=>{
  const updateTask = tasks.filter((_,i) => i !== index );
    setTasks(updateTask);
}


  return(
    <div className='todo-app'>

      <form style={{margin:"auto",marginTop:"300px"}}>
        <input type="text" value={newtask} placeholder='Enter Task' onChange={(e)=>setNewtask(e.target.value)}/>
        <button onClick={addTask}> Add Task</button>
        
      </form>

      <ul>
        {tasks.map((item,index)=>(
          <li key={index}>
          {item}
          <button onClick={()=> deleteTask(index)}>Remove Task</button>
        </li>
        ))}
      </ul>
      
    </div>
  )
}

export default App;
