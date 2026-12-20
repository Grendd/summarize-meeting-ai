"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icon";

const SHOW_AFTER_SCROLL = 240;

export function ScrollToTopButton() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const updateVisibility = () =>
			setVisible(window.scrollY > SHOW_AFTER_SCROLL);

		updateVisibility();
		window.addEventListener("scroll", updateVisibility, { passive: true });
		return () => window.removeEventListener("scroll", updateVisibility);
	}, []);

	return (
		<button
			className={`scroll-to-top${visible ? " is-visible" : ""}`}
			type="button"
			aria-label="Вернуться в начало страницы"
			aria-hidden={!visible}
			disabled={!visible}
			onClick={() => {
				window.scrollTo({
					top: 0,
					behavior: window.matchMedia(
						"(prefers-reduced-motion: reduce)",
					).matches
						? "auto"
						: "smooth",
				});
			}}
		>
			<Icon name="arrow-up" size={22} />
		</button>
	);
}
