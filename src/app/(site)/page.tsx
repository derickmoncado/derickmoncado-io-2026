"use client";

import AboutMe from "@/components/about-me/about-me";
import ContactMe from "@/components/contact-me/contact-me";
import Downloads from "@/components/downloads/downloads";
import Hero from "@/components/hero/hero";
import HireMe from "@/components/hire-me/hire-me";
import RecentContent from "@/components/recent-content/recent-content";
import Recommendations from "@/components/recommendations/recommendations";

export default function Home() {
	return (
		<>
			<Hero />
			<AboutMe />
			<Downloads />
			<RecentContent />
			<Recommendations />
			<HireMe />
			<ContactMe />
		</>
	);
}
