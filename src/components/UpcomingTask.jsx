import { IoMdTime } from "react-icons/io";

const UpcomingTask = ({ tasks = [], loading }) => {
	if (loading) {
		return (
			<div className="border rounded-xl bg-white w-75 h-50 flex items-center justify-center">
				Loading...
			</div>
		);
	}

	const pendingTasks = tasks.filter((task) => task.status === "Pending");

	return (
		<div className="relative border rounded-xl bg-gray-200 w-75 h-50 px-3 pb-3 overflow-auto scrollbar-hide cursor-pointer">
			<h3 className="text-xl font-bold top-0 sticky bg-gray-200 pt-3 pb-1">
				Up next
			</h3>
			<ul>
				{pendingTasks.length === 0 ? (
					<li className="text-gray-500 py-2">
						No pending tasks for today
					</li>
				) : (
					pendingTasks.map((task) => (
						<li key={task.id}>
							<div className="border-l-4 mb-3 mt-1 pl-1.5">
								<h3 className="text-sm font-bold">
									{task.title}
								</h3>
								<h4 className="text-sm text-gray-700 flex items-center gap-0.5">
									<IoMdTime />
									{task.dueTime}
								</h4>
							</div>
						</li>
					))
				)}
			</ul>
		</div>
	);
};

export default UpcomingTask;
