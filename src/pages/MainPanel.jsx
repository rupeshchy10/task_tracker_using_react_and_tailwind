import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const API_URL = import.meta.env.VITE_API_URL;

const MainPanel = ({ searchText }) => {
	const [tasks, setTasks] = useState([]);
	const [loading, setLoading] = useState(true);
	const [showForm, setShowForm] = useState(false);
	const [taskToEdit, setTaskToEdit] = useState(null);

	const markMissedTasks = (tasksArray) => {
		const now = new Date();
		return tasksArray.map((task) => {
			const taskDue = new Date(
				`${task.dueDate}T${task.dueTime || "23:59"}`
			);
			if (task.status === "Pending" && taskDue < now) {
				return { ...task, status: "Missed" };
			}
			return task;
		});
	};

	// Fetch tasks from mockapi.io
	const fetchTasks = async () => {
		try {
			setLoading(true);
			const res = await fetch(API_URL);
			const data = await res.json();

			const updatedTasks = markMissedTasks(data);

			setTasks(updatedTasks);
		} catch (err) {
			console.error(err);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchTasks();
	}, []);

	// Auto-update "Missed" status every minute
	useEffect(() => {
		const interval = setInterval(() => {
			setTasks((prevTasks) => markMissedTasks(prevTasks));
		}, 20000); // 1 minute interval

		return () => clearInterval(interval); // Cleanup on unmount
	}, []);

	const handleEditTask = (task) => {
		setTaskToEdit(task);
		setShowForm(true);
	};

	return (
		<div className="border-2 gap-4 max-w-4xl mx-auto my-4 space-y-4">
			<Banner tasks={tasks} loading={loading} />

			<TaskList
				tasks={tasks}
				setTasks={setTasks}
				loading={loading}
				setLoading={setLoading}
				searchText={searchText}
				onAddClick={() => setShowForm(true)}
				onEditTask={handleEditTask}
			/>

			{showForm && (
				<TaskForm
					taskToEdit={taskToEdit}
					onTaskAdded={(newOrUpdatedTask) =>
						setTasks((prevTasks) => {
							const updated = taskToEdit
								? prevTasks.map((t) =>
										t.id === taskToEdit.id
											? newOrUpdatedTask
											: t
								  )
								: [...prevTasks, newOrUpdatedTask];
							return markMissedTasks(updated);
						})
					}
					onClose={() => {
						setShowForm(false);
						setTaskToEdit(null);
					}}
				/>
			)}
		</div>
	);
};

export default MainPanel;
