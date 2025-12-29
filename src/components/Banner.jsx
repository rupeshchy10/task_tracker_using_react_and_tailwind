import banner from "../assets/banner.jpg";
import Progress from "./Progress";
import UpcomingTask from "./UpcomingTask";

const Banner = ({ tasks, loading }) => {
	const today = new Date().toISOString().split("T")[0];

	// Filter tasks by due today and sort by dueTime
	const todayTasks = (tasks || [])
		.filter((task) => task?.dueDate === today)
		.sort((a, b) => (a?.dueTime || "").localeCompare(b?.dueTime || ""));

	// Filter only pending tasks for count
	const pendingTodayTasks = todayTasks.filter(
		(task) => task?.status === "Pending"
	);

	// greeting
	const hour = new Date().getHours();
	let greeting = "Hello";
	if (hour >= 5 && hour < 12) greeting = "Good Morning";
	else if (hour >= 12 && hour < 17) greeting = "Good Afternoon";
	else if (hour >= 17 && hour < 21) greeting = "Good Evening";
	else greeting = "Good Night";

	return (
		<div className="rounded-xl bg-white p-2">
			<div
				className="relative rounded-xl min-w-[790px] h-100 bg-cover bg-center"
				style={{ backgroundImage: `url(${banner})` }}
			>
				<div className="pt-8 pl-8">
					<h1 className="text-4xl font-bold">Hello, {greeting}</h1>
					<h3 className="text-lg text-gray-700">
						{loading
							? "Loading..."
							: `You have ${pendingTodayTasks.length} ${
									pendingTodayTasks.length === 1
										? "Task"
										: "Tasks"
							  } for Today`}
					</h3>
				</div>
				<div className="absolute flex justify-between items-center bottom-8 inset-x-12">
					<Progress tasks={tasks} loading={loading} />
					<UpcomingTask tasks={todayTasks} loading={loading} />
				</div>
			</div>
		</div>
	);
};

export default Banner;
