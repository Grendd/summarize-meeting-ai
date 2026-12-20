import type { Metadata } from "next";
import "./globals.css";

const themeInitScript = `
try {
	const savedTheme = window.localStorage.getItem("meeting-ai-theme");
	let theme;
	if (savedTheme === "dark" || savedTheme === "light") {
		theme = savedTheme;
	} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
		theme = "dark";
	} else {
		theme = "light";
	}
	document.documentElement.dataset.theme = theme;
} catch {
	if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
		document.documentElement.dataset.theme = "dark";
	} else {
		document.documentElement.dataset.theme = "light";
	}
}
`;

export const metadata: Metadata = {
	title: "Meeting AI — итоги встреч без рутины",
	description:
		"Превратите расшифровку встречи в краткое содержание, решения и список задач.",
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="ru" suppressHydrationWarning>
			<head>
				<script
					id="theme-init"
					dangerouslySetInnerHTML={{ __html: themeInitScript }}
				/>
			</head>
			<body>{children}</body>
		</html>
	);
}
