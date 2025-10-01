import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className="min-h-screen flex flex-col bg-gradient-to-b from-[#1b2735] to-[#090a0f] text-white">
			<Header />
			<main className="flex-1 w-full max-w-3xl mx-auto px-4 py-8">{children}</main>
			<Footer />
		</div>
	);
};

export default MainLayout;
