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

	const fetchTasks = async () => {
		try {
			setLoading(true);
			const res = await fetch(API_URL);
			const data = await res.json();

			const today = new Date().toISOString().split("T")[0];
			const updatedTasks = data.map((task) => {
				if (
					task.status === "Pending" &&
					task.dueDate < today &&
					task.dueTime < today
				) {
					return { ...task, status: "Missed" };
				}
				return task;
			});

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
					onTaskAdded={(newOrUpdatedTask) => {
						setTasks((prevTasks) => {
							if (taskToEdit) {
								// Edit: replace the updated task
								return prevTasks.map((t) =>
									t.id === taskToEdit.id
										? newOrUpdatedTask
										: t
								);
							} else {
								// Add: append new task
								return [...prevTasks, newOrUpdatedTask];
							}
						});
					}}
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
