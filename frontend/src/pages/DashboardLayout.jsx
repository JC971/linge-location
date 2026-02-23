import { NavLink, Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./DashboardLayout.css";

const DashboardLayout = () => {
	const { isAuthenticated, user, loading, logout } = useAuth();

	if (loading) {
		return (
			<div className="loading-overlay">
				<div className="spinner"></div>
			</div>
		);
	}

	if (!isAuthenticated) {
		return <Navigate to="/login" replace />;
	}

	return (
		<div className="dashboard">
			<aside className="dashboard__sidebar">
				<div className="dashboard__user">
					<div className="dashboard__avatar">
						{user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
					</div>
					<div className="dashboard__user-info">
						<span className="dashboard__user-name">
							{user?.firstName
								? `${user.firstName} ${user.lastName || ""}`
								: "Bienvenue"}
						</span>
						<span className="dashboard__user-type">
							{user?.userType === "professionnel"
								? "Compte Pro"
								: "Compte Particulier"}
						</span>
					</div>
				</div>

				<nav className="dashboard__nav">
					<NavLink
						to="/dashboard"
						end
						className={({ isActive }) =>
							`dashboard__nav-link ${isActive ? "active" : ""}`
						}
					>
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.5"
						>
							<rect x="3" y="3" width="7" height="7" rx="1" />
							<rect x="14" y="3" width="7" height="7" rx="1" />
							<rect x="3" y="14" width="7" height="7" rx="1" />
							<rect x="14" y="14" width="7" height="7" rx="1" />
						</svg>
						Tableau de bord
					</NavLink>

					<NavLink
						to="/dashboard/new-order"
						className={({ isActive }) =>
							`dashboard__nav-link ${isActive ? "active" : ""}`
						}
					>
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.5"
						>
							<circle cx="12" cy="12" r="10" />
							<line x1="12" y1="8" x2="12" y2="16" />
							<line x1="8" y1="12" x2="16" y2="12" />
						</svg>
						Nouvelle commande
					</NavLink>

					<NavLink
						to="/dashboard/orders"
						className={({ isActive }) =>
							`dashboard__nav-link ${isActive ? "active" : ""}`
						}
					>
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.5"
						>
							<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
							<rect x="9" y="3" width="6" height="4" rx="1" />
							<path d="M9 14l2 2 4-4" />
						</svg>
						Mes commandes
					</NavLink>

					<NavLink
						to="/dashboard/profile"
						className={({ isActive }) =>
							`dashboard__nav-link ${isActive ? "active" : ""}`
						}
					>
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.5"
						>
							<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
							<circle cx="12" cy="7" r="4" />
						</svg>
						Mon profil
					</NavLink>
				</nav>

				<div className="dashboard__sidebar-footer">
					<button onClick={logout} className="dashboard__logout-btn">
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.5"
						>
							<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
							<polyline points="16 17 21 12 16 7" />
							<line x1="21" y1="12" x2="9" y2="12" />
						</svg>
						Déconnexion
					</button>
				</div>
			</aside>

			<main className="dashboard__main">
				<Outlet />
			</main>
		</div>
	);
};

export default DashboardLayout;
