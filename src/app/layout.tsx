import type { Metadata } from "next";
import "./globals.css";

const themeInitScript = `
try {
	const savedTheme = window.localStorage.getItem("meeting-ai-theme");
	const theme =
		savedTheme === "dark" || savedTheme === "light"
			? savedTheme
			: window.matchMedia("(prefers-color-scheme: dark)").matches
				? "dark"
				: "light";
	document.documentElement.dataset.theme = theme;
} catch {
	document.documentElement.dataset.theme =
		window.matchMedia("(prefers-color-scheme: dark)").matches
			? "dark"
			: "light";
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
