import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "Meeting AI — итоги встреч без рутины",
	description:
		"Превратите расшифровку встречи в краткое содержание, решения и список задач.",
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="ru">
			<body>{children}</body>
		</html>
	);
}
