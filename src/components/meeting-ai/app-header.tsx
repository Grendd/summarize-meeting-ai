import { Icon } from "./icon";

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
			</div>
		</header>
	);
}
