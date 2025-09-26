import { Link } from "react-router";
import Header from "./Header";
import RightArrow from "../assets/right-arrow.svg";
import { useState } from "react";

function Home() {
	const [email, setEmail] = useState("");
	return (
		<div className="min-w-screen min-h-screen bg-[url(/src/assets/background.png)] bg-top bg-cover">
			<div className="absolute left-0 top-0 h-screen w-screen bg-gradient-to-b from-black/85 via-black/60 to-black/80">
				<Header />
				<main className="mt-7 text-white flex flex-col justify-center text-center min-h-9/12 max-w-3/6 mx-auto">
					<h1 className="text-6xl font-black">
						Unlimited movies, TV shows and more
					</h1>
					<h3 className="text-2xl font-bold my-7">
						Starts at ₹149. Cancel at any time.
					</h3>
					<p className="text-lg mb-5">
						Ready to watch? Enter your email to create or restart
						your membership.
					</p>
					<div className="flex">
						<input
							type="email"
							placeholder="Email address"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							className="flex-1 bg-black/30 p-4 border border-gray-400 mr-3"
						/>
						<Link
							to={"/signup"}
							className="bg-primary-red flex justify-center items-center px-7 pr-4 rounded-sm text-2xl font-semibold"
						>
							Get Started
							<img
								src={RightArrow}
								alt="right arrow"
								className="w-10"
							/>
						</Link>
					</div>
				</main>
			</div>
		</div>
	);
}

export default Home;
