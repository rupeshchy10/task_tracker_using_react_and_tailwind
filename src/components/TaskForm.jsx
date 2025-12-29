import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const TaskForm = ({ onTaskAdded, onClose, taskToEdit }) => {
	const [isLoading, setIsLoading] = useState(false);

	const today = new Date();
	const currentDate = today.toLocaleDateString("en-CA");

	const currentTime = today.toLocaleTimeString("en-GB", {
		hour: "2-digit",
		minute: "2-digit",
	});

	const [title, setTitle] = useState(taskToEdit?.title || "");
	const [description, setDescription] = useState(
		taskToEdit?.description || ""
	);
	const [dueDate, setDueDate] = useState(taskToEdit?.dueDate || currentDate);
	const [dueTime, setDueTime] = useState(taskToEdit?.dueTime || currentTime);

	const minTime = dueDate === currentDate ? currentTime : "00:00";

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsLoading(true); // start loading

		const taskData = {
			title,
			description,
			dueDate: dueDate,
			dueTime: dueTime,
			status: taskToEdit?.status || "Pending",
			createdAt: taskToEdit?.createdAt || new Date().toISOString(),
		};

		try {
			const method = taskToEdit ? "PUT" : "POST";
			const url = taskToEdit ? `${API_URL}/${taskToEdit.id}` : API_URL;

			const res = await fetch(url, {
				method,
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(taskData),
			});

			if (!res.ok) {
				throw new Error("Failed to save task");
			}
			const resData = await res.json();
			onTaskAdded(resData);

			onClose();
			alert(
				taskToEdit
					? "Task updated successfully!"
					: "Task added successfully!"
			);
		} catch (error) {
			console.log(error);
		} finally {
			setIsLoading(false); // stop loading
		}
	};

	return (
		<div className="fixed inset-0 bg-white/10 backdrop-blur-sm flex items-center justify-center rounded-xl">
			<form
				onSubmit={handleSubmit}
				className="grid gap-2 border-8 border-white rounded-xl bg-gray-200 p-6 w-100"
			>
				<div className="flex justify-between">
					<h1 className="text-3xl font-bold underline">Task Form</h1>
					<button
						type="button"
						onClick={onClose}
						className="text-xl font-bold text-gray-800 cursor-pointer hover:text-black hover:scale-[1.5] transition-all duration-200"
					>
						✕
					</button>
				</div>
				{/* --------------Task Title----------- */}
				<div>
					<h3 className="font-semibold text-lg">
						Title<span className="text-[#ff0000]">*</span>
					</h3>
					<input
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						placeholder="Enter task title...."
						className="border w-full h-8 bg-white rounded p-1"
						required
					/>
				</div>

				{/* ---------------Task Description------------ */}
				<div>
					<h3 className="font-semibold text-lg">Description</h3>
					<textarea
						value={description}
						onChange={(e) => setDescription(e.target.value)}
						rows={4}
						placeholder="Write something about your task...."
						className="border w-full bg-white rounded p-1 resize-none"
					/>
				</div>

				{/* ----------------Due Date and Time------------------ */}
				<div className="flex w-full gap-6">
					<div className="w-1/2">
						<h3 className="font-semibold text-lg">
							Due Date<span className="text-[#ff0000]">*</span>
						</h3>
						<input
							type="date"
							value={dueDate}
							min={currentDate}
							onChange={(e) => setDueDate(e.target.value)}
							className="border bg-white rounded p-1 w-full text-gray-600"
							required
						/>
					</div>
					<div className="w-1/2">
						<h3 className="font-semibold text-lg">
							Due Time<span className="text-[#ff0000]">*</span>
						</h3>
						<input
							type="time"
							value={dueTime}
							min={minTime}
							onChange={(e) => setDueTime(e.target.value)}
							className="border bg-white rounded p-1 w-full text-gray-600"
							required
						/>
					</div>
				</div>

				{/* --------------Add or Update Button------------- */}
				<button
					type="submit"
					disabled={isLoading} // In order to prevent double submit
					className="border bg-black text-white text-xl font-semibold p-2 mx-16 mt-4 rounded cursor-pointer"
				>
					{isLoading
						? taskToEdit
							? "Updating..."
							: "Adding..."
						: taskToEdit
						? "Update"
						: "Add"}
				</button>
			</form>
		</div>
	);
};

export default TaskForm;
