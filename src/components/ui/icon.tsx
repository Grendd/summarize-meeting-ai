type IconProps = {
	name: string;
	size?: number;
};

export function Icon({ name, size = 16 }: IconProps) {
	const common = {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 1.8,
		strokeLinecap: "round" as const,
		strokeLinejoin: "round" as const,
		"aria-hidden": true as const,
	};

	if (name === "spark") {
		return (
			<svg {...common}>
				<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
				<path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
			</svg>
		);
	}
	if (name === "close") {
		return (
			<svg {...common}>
				<path d="m18 6-12 12M6 6l12 12" />
			</svg>
		);
	}
	if (name === "check") {
		return (
			<svg {...common}>
				<path d="m5 12 4 4L19 6" />
			</svg>
		);
	}
	if (name === "summary") {
		return (
			<svg {...common}>
				<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
			</svg>
		);
	}
	if (name === "document") {
		return (
			<svg {...common}>
				<path d="M6 3.5h8l4 4V20.5H6z" />
				<path d="M14 3.5v4h4M9 12h6M9 16h6" />
			</svg>
		);
	}
	if (name === "task") {
		return (
			<svg {...common}>
				<rect x="4" y="4" width="16" height="16" rx="3" />
				<path d="m8 12 2.5 2.5L16 9" />
			</svg>
		);
	}
	if (name === "question") {
		return (
			<svg {...common}>
				<circle cx="12" cy="12" r="9" />
				<path d="M12 8v4l2.5 2.5" />
			</svg>
		);
	}
	if (name === "history") {
		return (
			<svg {...common}>
				<path d="M3 12a9 9 0 1 0 3-6.7" />
				<path d="M3 4v5h5M12 7v5l3 2" />
			</svg>
		);
	}
	if (name === "copy") {
		return (
			<svg {...common}>
				<rect x="9" y="9" width="11" height="11" rx="2" />
				<path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" />
			</svg>
		);
	}
	if (name === "paperclip") {
		return (
			<svg {...common}>
				<path d="m8 12.5 6.7-6.7a3.2 3.2 0 0 1 4.5 4.5l-8.5 8.5a5 5 0 0 1-7.1-7.1l8.5-8.5" />
				<path d="m6.6 15.4 8.5-8.5" />
			</svg>
		);
	}
	if (name === "moon") {
		return (
			<svg {...common}>
				<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z" />
			</svg>
		);
	}
	if (name === "sun") {
		return (
			<svg {...common}>
				<circle cx="12" cy="12" r="3.5" />
				<path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
			</svg>
		);
	}
	if (name === "chevron-down") {
		return (
			<svg {...common}>
				<path d="m6 9 6 6 6-6" />
			</svg>
		);
	}
	if (name === "chevron-up") {
		return (
			<svg {...common}>
				<path d="m6 15 6-6 6 6" />
			</svg>
		);
	}
	if (name === "arrow-up") {
		return (
			<svg {...common}>
				<path d="M12 19V5M5 12l7-7 7 7" />
			</svg>
		);
	}
	return null;
}
