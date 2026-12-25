
import { useState } from "react";

function TaskList({ tasks, toggleTaskCompletion, deleteTask, editTask }) {

    const [filter, setFilter] = useState("all");

    // Get today's date in YYYY-MM-DD format
    const now = new Date();

    const todayString = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    // Filter tasks
    function filterTasks(tasks, filter) {
        switch (filter) {
            case "completed":
                return tasks.filter((task) => task.completed);

            case "pending":
                return tasks.filter((task) => !task.completed);

            case "overdue":
                return tasks.filter(
                    (task) =>
                        !task.completed &&
                        task.dueDate &&
                        task.dueDate < todayString
                );

            default:
                return tasks;
        }
    }

    const filteredTasks = filterTasks(tasks, filter);

    return (
        <div className="task-list">

            {tasks.length === 0 ? (
                <h3>No tasks yet. Add your first task!</h3>
            ) : (
                <>
                    <div className="task-header">
                        <p id="heading">Your Tasks</p>

                        <div className="filters">

                            <button
                                className={filter === "all" ? "active" : ""}
                                onClick={() => setFilter("all")}
                            >
                                All
                            </button>

                            <button
                                className={filter === "completed" ? "active" : ""}
                                onClick={() => setFilter("completed")}
                            >
                                Completed
                            </button>

                            <button
                                className={filter === "pending" ? "active" : ""}
                                onClick={() => setFilter("pending")}
                            >
                                Pending
                            </button>

                            <button
                                className={filter === "overdue" ? "active" : ""}
                                onClick={() => setFilter("overdue")}
                            >
                                Overdue
                            </button>

                        </div>
                    </div>

                    {filteredTasks.length === 0 ? (
                        <h3>
                            {filter === "completed"
                                ? "No completed tasks found."
                                : filter === "overdue"
                                    ? "No overdue tasks found."
                                    : filter === "pending"
                                        ? "No pending tasks found."
                                        : "No tasks found."}
                        </h3>
                    ) : (
                        <ol>
                            {filteredTasks.map((task) => {

                                // Check whether the task is overdue
                                const isOverdue =
                                    !task.completed &&
                                    task.dueDate &&
                                    task.dueDate < todayString;

                                const priority = task.priority || "medium";

                                return (
                                    <li key={task.id}>

                                        <input
                                            type="checkbox"
                                            checked={task.completed}
                                            onChange={() => toggleTaskCompletion(task.id)}
                                        />

                                        <div className="task-details">

                                            <span className={
                                                task.completed ? "completed" : "pending"
                                            }>
                                                {task.title}
                                            </span>

                                            <span className={`priority ${priority}`}>
                                                {priority.charAt(0).toUpperCase() + priority.slice(1)}
                                            </span>

                                            {task.dueDate && (
                                                <span className="due-date">
                                                    Due: {task.dueDate}
                                                </span>
                                            )}

                                        </div>

                                        {/* Task status */}
                                        <span className={
                                            task.completed
                                                ? "status-done"
                                                : isOverdue
                                                    ? "status-overdue"
                                                    : "status-pending"
                                        }>
                                            {task.completed
                                                ? "Completed"
                                                : isOverdue
                                                    ? "Overdue"
                                                    : "Pending"}
                                        </span>

                                        <button
                                            className="delete-button"
                                            onClick={() => deleteTask(task.id)}
                                        >
                                            Delete
                                        </button>

                                        <button
                                            className="edit-button"
                                            onClick={() => editTask(task.id)}
                                        >
                                            Edit
                                        </button>

                                    </li>
                                );
                            })}
                        </ol>
                    )}
                </>
            )}

        </div>
    );
}

export default TaskList;
