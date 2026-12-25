import { useState, useEffect } from "react";

import Header from "./Components/Header";
import TaskStats from "./Components/TaskStats";
import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";

function App() {

 
//  const[tasks,setTasks] = useState( [
  
    const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
});
// ]);
    
   useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]); 

    function addTask(taskDetails){
    
        const newTask = {id: Date.now(), ...taskDetails, completed: false};
        const newTasks = [...tasks, newTask];
        setTasks(newTasks);

       
    }
    
   function toggleTaskCompletion(taskId) {
    const updatedTasks = tasks.map((task) => {
        if (task.id === taskId) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    setTasks(updatedTasks);
}

  function deleteTask(taskId) {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(updatedTasks);
  }

 function editTask(taskId) {
    const updatedTasks = tasks.map((task) => {
        if (task.id === taskId) {
            const newTitle = prompt("Enter the new title for the task:", task.title);
            if (newTitle !== null && newTitle.trim() !== "") {
                return { ...task, title: newTitle.trim() };
            }
        }
        return task;
    });
    setTasks(updatedTasks);
}



    return ( 
        <div className="app-container">

            <Header />

            <main className="main-content">

                <section className="welcome-section">
                    <h2>Welcome back!</h2>
                    <p>Manage your tasks and stay productive.</p>
                </section>

                <TaskStats taskArray={tasks} />
                <TaskForm addTask={addTask} />
                <TaskList tasks={tasks} toggleTaskCompletion={toggleTaskCompletion} deleteTask={deleteTask} editTask={editTask} />

            </main>

        </div>
    );
}

export default App;
