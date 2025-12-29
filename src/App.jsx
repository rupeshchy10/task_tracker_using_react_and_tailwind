import { useState } from "react";
import Topbar from "./components/Topbar";
import MainPanel from "./pages/MainPanel";

const App = () => {
	const [searchText, setSearchText] = useState("");

	return (
		<div className="bg-gray-200">
			<Topbar onSearch={setSearchText} />
			<MainPanel searchText={searchText} />
		</div>
	);
};

export default App;
