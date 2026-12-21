"use client";

import { useId, useState, type ReactNode } from "react";
import { Collapsible } from "./collapsible";
import { Icon, type IconName } from "./icon";

type CollapsibleSectionProps = {
	icon: IconName;
	title: string;
	children: ReactNode;
	className: string;
	headingClassName?: string;
	contentClassName?: string;
	defaultExpanded?: boolean;
	expanded?: boolean;
	onExpandedChange?: (expanded: boolean) => void;
	collapsible?: boolean;
};

export function CollapsibleSection({
	icon,
	title,
	children,
	className,
	headingClassName = "",
	contentClassName = "",
	defaultExpanded = false,
	expanded: controlledExpanded,
	onExpandedChange,
	collapsible = true,
}: CollapsibleSectionProps) {
	const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
	const expanded = controlledExpanded ?? internalExpanded;
	const id = useId();
	const titleId = `${id}-title`;
	const contentId = `${id}-content`;

	function toggleExpanded() {
		const nextExpanded = !expanded;
		if (controlledExpanded === undefined) {
			setInternalExpanded(nextExpanded);
		}
		onExpandedChange?.(nextExpanded);
	}

	return (
		<section
			className={`collapsible-section ${className}`}
			aria-labelledby={titleId}
		>
			{collapsible ? (
				<button
					className={`card-head collapsible-section-heading ${headingClassName}`}
					type="button"
					aria-expanded={expanded}
					aria-controls={contentId}
					aria-label={`${expanded ? "Свернуть" : "Развернуть"}: ${title}`}
					onClick={toggleExpanded}
				>
					<span className="card-icon">
						<Icon name={icon} size={15} />
					</span>
					<span id={titleId}>{title}</span>
					<span className="card-toggle" aria-hidden="true">
						<Icon
							name={expanded ? "chevron-up" : "chevron-down"}
							size={15}
						/>
					</span>
				</button>
			) : (
				<div
					className={`card-head collapsible-section-heading ${headingClassName}`}
				>
					<span className="card-icon">
						<Icon name={icon} size={15} />
					</span>
					<span id={titleId}>{title}</span>
				</div>
			)}
			<Collapsible expanded={expanded}>
				<div id={contentId} className={contentClassName}>
					{children}
				</div>
			</Collapsible>
		</section>
	);
}
