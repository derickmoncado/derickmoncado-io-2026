"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import styles from "./footer.module.scss";

function subscribeToYearChange(onChange: () => void) {
	const interval = window.setInterval(onChange, 60_000);
	window.addEventListener("focus", onChange);

	return () => {
		window.clearInterval(interval);
		window.removeEventListener("focus", onChange);
	};
}

const getCurrentYear = () => new Date().getFullYear();
const getServerYear = () => null;

export default function Footer() {
	const year = useSyncExternalStore(subscribeToYearChange, getCurrentYear, getServerYear);

	return (
		<footer className={`${styles["footer"]} container`}>
			<Link href="/moncadomedia">
				© {year} <span>MoncadoMedia LLC</span>
			</Link>
		</footer>
	);
}
