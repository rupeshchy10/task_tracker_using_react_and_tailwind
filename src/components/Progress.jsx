const Progress = ({ tasks = [], loading }) => {
	if (loading) {
		return (
			<div className="border rounded-xl bg-gray-200 w-75 h-50 flex items-center justify-center">
				Loading...
			</div>
		);
	}

	const doneCount = tasks.filter((task) => task.status === "Done").length;

	const pendingCount = tasks.filter(
		(task) => task.status === "Pending" || task.status === "Missed"
	).length;

	const totalTasks = doneCount + pendingCount;

	const progressPercent =
		totalTasks === 0 ? 0 : Math.round((doneCount / totalTasks) * 100);
	return (
		<div className="relative border rounded-xl bg-gray-200 w-75 h-50 px-3 pb-3 overflow-auto">
			<h3 className=" text-xl font-bold top-0 sticky pt-2">
				Your Progress
			</h3>
			<div className="flex flex-col gap-2 items-center justify-between mt-1">
				<div className="flex text-center space-x-12">
					<div className="border-2 border-gray-400 bg-white px-4 rounded-lg p-1">
						<h2 className="text-2xl font-bold text-green-500">
							{totalTasks}
						</h2>
						<h3 className="text-lg text-gray-600">Total</h3>
					</div>
					<div className="border-2 border-gray-400 bg-white px-4 rounded-lg p-1">
						<h2 className="text-2xl font-bold text-green-500">
							{doneCount}
						</h2>
						<h3 className="text-lg text-gray-600">Done</h3>
					</div>
				</div>
				<div className="border-2 border-gray-400 bg-white px-4 rounded-lg text-center pt-1">
					<h2 className="text-2xl font-bold text-blue-500">
						{progressPercent}%
					</h2>
					<h3 className="text-lg text-gray-600">Progress</h3>
				</div>
			</div>
		</div>
	);
};

export default Progress;
