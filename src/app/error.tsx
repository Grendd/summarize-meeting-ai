"use client";

import { useEffect } from "react";

export default function GlobalError({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<main className="main" role="alert">
			<h1>Что-то пошло не так</h1>
			<p className="intro">
				Не удалось загрузить страницу. Попробуйте обновить её.
			</p>
			<button className="primary-btn" type="button" onClick={reset}>
				Попробовать снова
			</button>
		</main>
	);
}
