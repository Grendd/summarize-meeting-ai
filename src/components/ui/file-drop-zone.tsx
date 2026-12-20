"use client";

import { useRef, useState, type DragEvent, type ReactNode } from "react";

type FileDropZoneProps = {
	children: ReactNode;
	disabled?: boolean;
	overlayText: string;
	onFilesDrop: (files: File[]) => void;
};

export function FileDropZone({
	children,
	disabled = false,
	overlayText,
	onFilesDrop,
}: FileDropZoneProps) {
	const dragDepthRef = useRef(0);
	const [isDragging, setIsDragging] = useState(false);

	function handleDragEnter(event: DragEvent<HTMLDivElement>) {
		if (disabled || !event.dataTransfer.types.includes("Files")) {
			return;
		}
		event.preventDefault();
		dragDepthRef.current += 1;
		setIsDragging(true);
	}

	function handleDragLeave(event: DragEvent<HTMLDivElement>) {
		if (disabled || !event.dataTransfer.types.includes("Files")) {
			return;
		}
		event.preventDefault();
		dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
		if (dragDepthRef.current === 0) {
			setIsDragging(false);
		}
	}

	function handleDragOver(event: DragEvent<HTMLDivElement>) {
		if (disabled || !event.dataTransfer.types.includes("Files")) {
			return;
		}
		event.preventDefault();
		event.dataTransfer.dropEffect = "copy";
	}

	function handleDrop(event: DragEvent<HTMLDivElement>) {
		if (!event.dataTransfer.types.includes("Files")) {
			return;
		}
		event.preventDefault();
		dragDepthRef.current = 0;
		setIsDragging(false);
		if (disabled) {
			return;
		}

		onFilesDrop(Array.from(event.dataTransfer.files));
	}

	return (
		<div
			className={`file-drop-zone${isDragging ? " is-dragging" : ""}`}
			onDragEnter={handleDragEnter}
			onDragLeave={handleDragLeave}
			onDragOver={handleDragOver}
			onDrop={handleDrop}
		>
			{children}
			{isDragging && (
				<div className="file-drop-zone-overlay" aria-hidden="true">
					{overlayText}
				</div>
			)}
		</div>
	);
}
