"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type CollapsibleProps = {
	expanded: boolean;
	children: ReactNode;
};

export function Collapsible({ expanded, children }: CollapsibleProps) {
	const [contentHeight, setContentHeight] = useState(0);
	const [measured, setMeasured] = useState(false);
	const contentRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const content = contentRef.current;
		if (!content) {
			return;
		}

		const updateHeight = () => setContentHeight(content.scrollHeight);
		updateHeight();
		setMeasured(true);
		const observer = new ResizeObserver(updateHeight);
		observer.observe(content);
		return () => observer.disconnect();
	}, []);

	return (
		<div
			className={`collapsible${measured ? "" : " collapsible-initial"}`}
			style={{ height: expanded ? `${contentHeight}px` : "0px" }}
			aria-hidden={!expanded}
		>
			<div ref={contentRef}>{children}</div>
		</div>
	);
}
