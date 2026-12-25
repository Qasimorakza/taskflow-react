import { useState } from "react"; 

function TaskForm({addTask}) {
   
    const [taskTitle, setTaskTitle] = useState("");
    
    const[priority, setPriority] = useState("medium");
    const[dueDate, setDueDate] = useState("");


    function handlesubmit(e) {
        e.preventDefault();
        addTask({
            title: taskTitle,
            priority: priority,
            dueDate: dueDate,
        });
        setTaskTitle("");
        setPriority("medium");
        setDueDate("");
    }

 const now = new Date();
const todayString  = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

function handleDueDateChange(event) {
    const selectedValue = event.target.value;

    if (!selectedValue) {
        setDueDate("");
        return;
    }

    if (selectedValue < todayString) {
        // alert("Please select a correct date. Past dates are not allowed.");
        setDueDate("");
        return;
    }

    setDueDate(selectedValue);
}

    return (
        <form id= "task-form" onSubmit ={handlesubmit}>
            <label htmlFor="taskTitle">Task title</label>
           <div id= "input-div">
            <input
            id="taskTitle"
                type="text"
                placeholder="Enter a task..."
                value={taskTitle}
                onChange={(event) => setTaskTitle(event.target.value)}
            />

          </div>

           <div id="task-options">
            <label htmlFor="priority">Priority</label>
            <select
                id="priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
            >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>
            <label htmlFor="dueDate">Due Date</label>
            <input
                id="dueDate"
                type="date"
                min={todayString}
                value={dueDate}
                onChange={handleDueDateChange}
            />
            <button id="submit-btn" type="submit"
             disabled = {taskTitle.trim() === ""}
             >
                Add Task</button>
            </div>
        </form>
    );
}


export default TaskForm;


