import { Link } from "react-router";
import Logo from "../assets/logo.svg";
import DownArrow from "../assets/down-arrow.svg";

function Header() {
	return (
		<header className="p-7 px-32 flex justify-between items-center">
			<Link to={"/"}>
				<img
					src={Logo}
					alt="logo"
					className="w-36"
				/>
			</Link>
			<nav>
				<ul className="flex gap-5 items-center">
					<li className="relative">
						<select className="cursor-pointer rounded-md appearance-none text-white border border-gray-400 p-1.5 px-5 pr-9 text-sm font-semibold">
							<option
								className="text-black"
								value={"english"}
							>
								English
							</option>
							<option
								className="text-black"
								value={"hindi"}
							>
								Hindi
							</option>
						</select>
						<img
							className=" pointer-events-none absolute w-5 right-3 top-1/2 -translate-y-1/2"
							src={DownArrow}
							alt="down arrow"
						/>
					</li>
					<li>
						<Link
							to={"/login"}
							className="p-1.5 px-3.5 bg-primary-red rounded-sm text-white font-semibold text-sm"
						>
							Sign In
						</Link>
					</li>
				</ul>
			</nav>
		</header>
	);
}

export default Header;
