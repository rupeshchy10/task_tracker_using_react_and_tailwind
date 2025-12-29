import { IoMdAddCircleOutline } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const TaskList = ({
	tasks,
	setTasks,
	searchText,
	onAddClick,
	onEditTask,
	loading,
}) => {
	const [updatingId, setUpdatingId] = useState(null);

	// refetch when form triggers
	const handleToggle = async (task) => {
		setUpdatingId(task.id);

		const newStatus =
			task.status === "Done" ? task.previousStatus || "Pending" : "Done";

		// Optimistic UI update
		setTasks((prev) =>
			prev.map((t) =>
				t.id === task.id
					? {
							...t,
							status: newStatus,
							previousStatus:
								task.status === "Done" ? null : task.status,
					  }
					: t
			)
		);

		try {
			// WAIT for backend to save
			await fetch(`${API_URL}/${task.id}`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					status: newStatus,
					previousStatus: task.status === "Done" ? null : task.status,
				}),
			});

			setUpdatingId(null);
		} catch (error) {
			console.log("Failed to update status", error);
		}
	};

	// Delete task
	const handleDelete = async (id) => {
		if (!window.confirm("Are you sure you want to delete this task?"))
			return;

		try {
			await fetch(`${API_URL}/${id}`, { method: "DELETE" });
			setTasks((prev) => prev.filter((t) => t.id !== id));
			alert("Task deleted successfully!");
		} catch (error) {
			console.log(error);
		}
	};

	// For Sorting task
	const [sortBy, setSortBy] = useState(localStorage.getItem("sortBy") || "");
	const [asc, setAsc] = useState(
		localStorage.getItem("asc") === "false" ? false : true
	);

	useEffect(() => {
		localStorage.setItem("sortBy", sortBy);
		localStorage.setItem("asc", asc);
	}, [sortBy, asc]);

	const sortedTasks = [...tasks].sort((a, b) => {
		if (!sortBy) return 0;

		if (sortBy === "title") {
			return asc
				? a.title.localeCompare(b.title)
				: b.title.localeCompare(a.title);
		}

		if (sortBy === "dueDate") {
			return asc
				? new Date(a.dueDate) - new Date(b.dueDate)
				: new Date(b.dueDate) - new Date(a.dueDate);
		}

		return 0;
	});

	// for task status filtering
	const [statusFilter, setStatusFilter] = useState(
		localStorage.getItem("statusFilter") || "All"
	);

	useEffect(() => {
		localStorage.setItem("statusFilter", statusFilter);
	}, [statusFilter]);

	// for searching task
	const filteredTasks = sortedTasks
		.filter((task) =>
			task?.title.toLowerCase().includes(searchText.toLowerCase())
		)
		.filter((task) =>
			statusFilter === "All" ? true : task.status === statusFilter
		);

	// status color class
	const getStatusColor = (status) => {
		switch (status) {
			case "Done":
				return "text-green-600 font-semibold";
			case "Pending":
				return "text-yellow-600 font-semibold";
			case "Missed":
				return "text-red-600 font-semibold";
			default:
				return "";
		}
	};

	return (
		<div className="rounded-xl bg-white p-2">
			<div className="rounded-xl min-w-[790px] bg-gray-200 p-2">
				{/* -----------Heading Section----------- */}
				<div className="flex justify-between">
					<div>
						<h1 className="text-2xl font-bold">Task Tracker</h1>
						<p>Her you can see your task history</p>
					</div>
					<div className="flex space-x-4 items-center text-xl font-semibold">
						{/* -------------Sorting------------ */}
						<select
							className="border border-gray-300 rounded-xl p-1.5 bg-white cursor-pointer"
							value={`${sortBy}-${asc}`}
							onChange={(e) => {
								const [key, order] = e.target.value.split("-");
								setSortBy(key);
								setAsc(order === "true");
							}}
						>
							<option value="">Sort by:</option>
							<option value="title-true">Title A–Z</option>
							<option value="title-false">Title Z–A</option>
							<option value="dueDate-true">Due Date ↑</option>
							<option value="dueDate-false">Due Date ↓</option>
						</select>

						{/* ----------------Filter status----------- */}
						<select
							className="border border-gray-300 rounded-xl p-1.5 bg-white cursor-pointer"
							value={statusFilter}
							onChange={(e) => setStatusFilter(e.target.value)}
						>
							<option value="All">All Status</option>
							<option value="Pending">Pending</option>
							<option value="Done">Done</option>
							<option value="Missed">Missed</option>
						</select>

						<button
							onClick={onAddClick}
							className="flex border border-gray-300 rounded-xl bg-white items-center py-1.5 pl-2 pr-4 gap-2 cursor-pointer hover:bg-blue-500 hover:text-gray-100 transition-all duration-300"
						>
							<IoMdAddCircleOutline />
							Add new task
						</button>
					</div>
				</div>

				{/* --------------Table of Task list-------------- */}
				<table className="w-full mt-2">
					<thead>
						<tr className="border-y">
							<th className="p-1">Title</th>
							<th className="p-1">Due Date</th>
							{/* <th className="p-1">Due Time</th> */}
							<th className="p-1">Status</th>
							<th className="p-1">Action</th>
						</tr>
					</thead>
					<tbody>
						{loading ? (
							<tr>
								<td
									colSpan="4"
									className="text-center py-4 text-gray-500"
								>
									Loading...
								</td>
							</tr>
						) : tasks.length === 0 ? (
							<tr>
								<td
									colSpan="4"
									className="text-center py-4 text-gray-500"
								>
									No task yet.
								</td>
							</tr>
						) : filteredTasks.length === 0 ? (
							<tr>
								<td
									colSpan="4"
									className="text-center py-4 text-gray-500"
								>
									No task found.
								</td>
							</tr>
						) : (
							filteredTasks.map((task) => (
								<tr
									key={task.id}
									className="border-b hover:bg-gray-300"
								>
									<td className="p-3 flex items-center gap-3">
										<input
											type="checkbox"
											checked={task.status === "Done"}
											disabled={updatingId === task.id}
											onChange={() => handleToggle(task)}
											className="h-4 w-4 cursor-pointer"
										/>
										<span
											className={
												task.status === "Done"
													? "line-through text-gray-400"
													: task.status === "Missed"
													? "line-through text-red-400"
													: ""
											}
										>
											{task.title}
										</span>
									</td>

									<td className="py-3 text-center whitespace-nowrap">
										<span
											className={
												task.status === "Done"
													? "line-through text-gray-400"
													: task.status === "Missed"
													? "line-through text-red-400"
													: ""
											}
										>
											{task.dueDate}
										</span>
									</td>
									{/* <td className="text-center py-3 whitespace-nowrap">
									{task.dueTime}
								</td> */}
									<td
										className={`text-center py-3 ${getStatusColor(
											task.status
										)}`}
									>
										{task.status}
									</td>
									<td className="text-center py-3 space-x-1 whitespace-nowrap">
										<button
											className="text-[#0000ff] cursor-pointer"
											onClick={() => onEditTask(task)}
										>
											<FaRegEdit />
										</button>
										<button
											className="text-[#ff0000] cursor-pointer"
											onClick={() =>
												handleDelete(task.id)
											}
										>
											<MdDelete />
										</button>
									</td>
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
};

export default TaskList;
