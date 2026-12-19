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
	return null;
}
