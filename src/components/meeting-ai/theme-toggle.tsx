"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icon";

type Theme = "light" | "dark";
const THEME_STORAGE_KEY = "meeting-ai-theme";

export function ThemeToggle() {
	const [theme, setTheme] = useState<Theme>("light");

	useEffect(() => {
		const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
		const initialTheme: Theme =
			savedTheme === "dark" || savedTheme === "light"
				? savedTheme
				: window.matchMedia("(prefers-color-scheme: dark)").matches
					? "dark"
					: "light";

		setTheme(initialTheme);
		document.documentElement.dataset.theme = initialTheme;
	}, []);

	function toggleTheme() {
		const nextTheme = theme === "dark" ? "light" : "dark";
		setTheme(nextTheme);
		window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
		document.documentElement.dataset.theme = nextTheme;
	}

	return (
		<button
			className="theme-toggle"
			type="button"
			onClick={toggleTheme}
			aria-label={
				theme === "dark"
					? "Переключить на светлую тему"
					: "Переключить на тёмную тему"
			}
			aria-pressed={theme === "dark"}
			title={
				theme === "dark"
					? "Переключить на светлую тему"
					: "Переключить на тёмную тему"
			}
		>
			<Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
		</button>
	);
}
