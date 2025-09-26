import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./Home";
import Login from "./Login";

function Body() {
	const router = createBrowserRouter([
		{
			path: "/",
			Component: Home,
		},
		{
			path: "/login",
			Component: Login,
		},
	]);
	return (
		<div className="font-avenir">
			<RouterProvider router={router} />
		</div>
	);
}

export default Body;
