import { useState,useEffect } from 'react'
import './App.css'
import{supabase} from '../services/supbase'

function App() {
  
interface Task {
id: number
title: string
description: string
created_at: string
}

const tableName: string = 'tasks'


const [newTask, setNewTask] = useState({ title: "", description: ""})
const [tasks, setTasks] = useState<Task[]>([])
const [newDescription, setNewDescription] = useState("")

// Delete function
const deleteTask = async (id: number) => {
const { error } = await supabase
.from(tableName)
.delete() // delete
.eq("id", id)

if (error) {
console.error("Error delete task", error.message)
return;
} else {
console.log("Succesful delete")
} // delete succesful

}

// Update function
const updateTask = async (id: number) => {
const { error } = await supabase
.from(tableName)
.update(newDescription) // update
.eq("id", id)

if (error) {
console.error("Error update task", error.message)
return;
} else {
console.log("Succesful update")
} // update succesful

}


// Read function
const fetchTask = async () => {

const { data, error } = await supabase
.from(tableName)
.select("*")
.order("created_at", {ascending: true})

if (error) {
console.error("Error fetch task", error.message)
return;
} else {
console.log("Succesful fetch")
}

setTasks(data) // usestate setTasks to put it in the data in []
}

// Create function
const sumbitTask = async () => { // create function with 'async'

const { error } = await supabase // connecting with supabase
.from(tableName) // table name
.insert(newTask) // insert the data to the table
.single() // once insert

if (error) { // check if there is an error
console.error("Error insert task", error.message)
return;
} else {
console.log("Succesful insert") // succesful
}

setNewTask({title: "", description: ""}); // calling setNewTask to empty input, when succesful
}
  useEffect(() =>{
    fetchTask();
})

 return (
    <>
      <h1>Supabase x React js</h1>

      <form action={sumbitTask}>

       <input
         type="text"
         placeholder='Title Here'
         required
         onChange={ (e) => {                             // onChange lamda function
           setNewTask( (prev) =>  ({...prev, title: e.target.value}))
         }}
       />

       <textarea
         name=''
         id=''
         placeholder='Description Here'
         required
         onChange={ (e) => {                             // onChange lamda function
           setNewTask( (prev) =>  ({...prev, description: e.target.value}))
         }}
       />

       <button>Add Task</button>

     </form>
      {/* use useState and ReadTask function to display the tasks */}

        <ul>
       {tasks.map((task, key) => (
       <li key={key}>
         <div>

           <h3>{task.title}</h3>
           <p>{task.description}</p>
           <textarea
             placeholder='Edit description'
             onChange={(e) => {
               setNewDescription(e.target.value)
             }}
           />
           <button onClick={() => updateTask(task.id)}>Update Task</button>
           <button onClick={() => deleteTask(task.id)}>Delete Task</button>

         </div>
       </li>
       ))}
</ul>
    </>
  )
}

export default App
