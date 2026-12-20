import { Icon } from "./icon";
import { ThemeToggle } from "./theme-toggle";

export function AppHeader() {
	return (
		<header className="topbar">
			<div className="topbar-inner">
				<div className="brand">
					<span className="brand-mark">
						<Icon name="spark" size={18} />
					</span>
					Meeting AI
				</div>
				<ThemeToggle />
			</div>
		</header>
	);
}
