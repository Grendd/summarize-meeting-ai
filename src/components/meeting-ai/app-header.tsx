import { Icon } from "@/components/ui/icon";
import { ThemeToggle } from "./theme-toggle";

export function AppHeader({
	onReturnToInput,
}: {
	onReturnToInput: () => void;
}) {
	return (
		<header className="topbar">
			<div className="topbar-inner">
				<button
					className="brand brand-button"
					type="button"
					aria-label="Meeting AI — перейти к полю ввода"
					onClick={onReturnToInput}
				>
					<span className="brand-mark">
						<Icon name="spark" size={18} />
					</span>
					Meeting AI
				</button>
				<ThemeToggle />
			</div>
		</header>
	);
}
