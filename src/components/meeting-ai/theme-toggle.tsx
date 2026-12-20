"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";

type Theme = "light" | "dark";
const THEME_STORAGE_KEY = "meeting-ai-theme";

export function ThemeToggle() {
	const [theme, setTheme] = useState<Theme>("light");

	useEffect(() => {
		const documentTheme = document.documentElement.dataset.theme;
		const initialTheme: Theme = documentTheme === "dark" ? "dark" : "light";

		setTheme(initialTheme);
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
