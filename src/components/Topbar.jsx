import { RiSearchLine } from "react-icons/ri";
import logo from "../assets/logo.png";
import { useEffect, useState } from "react";

const Topbar = ({ onSearch }) => {
	const [search, setSearch] = useState("");

	// debounce effect
	useEffect(() => {
		const timer = setTimeout(() => {
			onSearch(search);
		}, 1000);

		return () => clearTimeout(timer);
	}, [search, onSearch]);

	return (
		<div className="flex justify-between items-center max-w-4xl mx-auto border-2 sticky top-0 bg-gray-200 z-50">
			<div className="flex gap-2 mx-auto">
				<img src={logo} alt="logo" className="w-8 h-8" />
				<h1 className="text-3xl font-bold">Task Tracker</h1>
			</div>
			<div className="bg-white flex p-2 rounded-lg gap-4">
				<div className="relative flex items-center">
					<RiSearchLine className="absolute text-xl ml-2" />
					<input
						className="border rounded-lg bg-gray-200 p-1 pl-8 min-w-xl"
						placeholder="Search task"
						value={search}
						onChange={(e) => setSearch(e.target.value)}
					/>
				</div>
				<h3 className="border-3 border-blue-600 rounded-full p-1 font-bold">
					RC
				</h3>
			</div>
		</div>
	);
};

export default Topbar;
