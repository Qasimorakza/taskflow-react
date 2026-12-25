import StatCard from "./StatCard";

function TaskStats({ taskArray }) {
    const totalTasks = taskArray.length;

    const completedTasks = taskArray.filter(
        (task) => task.completed
    ).length;

    const pendingTasks = totalTasks - completedTasks;

    const now = new Date();

    const todayString = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    const overdueTasks = taskArray.filter((task) => {
        return (
            task.dueDate &&
            task.dueDate < todayString &&
            !task.completed
        );
    }).length;

    return (
        <section className="stats-container">
            <StatCard taskName="Total Tasks" taskNumber={totalTasks} />
            <StatCard taskName="Pending Tasks" taskNumber={pendingTasks} />
            <StatCard taskName="Completed Tasks" taskNumber={completedTasks} />
            <StatCard taskName="Overdue Tasks" taskNumber={overdueTasks} />
        </section>
    );
}

export default TaskStats;