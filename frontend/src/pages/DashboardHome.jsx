import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ordersService } from "../services/api";
import "./DashboardHome.css";

const DashboardHome = () => {
	const { user } = useAuth();
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);
	const [stats, setStats] = useState({
		totalOrders: 0,
		activeOrders: 0,
		pendingOrders: 0,
	});

	useEffect(() => {
		const loadOrders = async () => {
			try {
				const data = await ordersService.getOrders();
				setOrders(data);

				// Calculer les statistiques
				setStats({
					totalOrders: data.length,
					activeOrders: data.filter((o) =>
						["confirmee", "livree", "en_cours"].includes(o.status),
					).length,
					pendingOrders: data.filter((o) => o.status === "en_attente").length,
				});
			} catch (error) {
				console.error("Erreur chargement commandes:", error);
			} finally {
				setLoading(false);
			}
		};

		loadOrders();
	}, []);

	const getStatusLabel = (status) => {
		const labels = {
			en_attente: "En attente",
			confirmee: "Confirmée",
			preparee: "Préparée",
			livree: "Livrée",
			en_cours: "En cours",
			retournee: "Retournée",
			annulee: "Annulée",
		};
		return labels[status] || status;
	};

	const getStatusClass = (status) => {
		const classes = {
			en_attente: "warning",
			confirmee: "success",
			preparee: "info",
			livree: "success",
			en_cours: "info",
			retournee: "default",
			annulee: "error",
		};
		return classes[status] || "default";
	};

	const recentOrders = orders.slice(0, 5);

	return (
		<div className="dashboard-home">
			<div className="dashboard-home__header">
				<div>
					<h1 className="dashboard-home__title">
						Bonjour, {user?.firstName || "Bienvenue"} !
					</h1>
					<p className="dashboard-home__subtitle">
						Voici un aperçu de votre activité
					</p>
				</div>
				<Link to="/dashboard/new-order" className="btn btn-accent">
					Nouvelle commande
				</Link>
			</div>

			{/* Stats Cards */}
			<div className="dashboard-stats">
				<div className="dashboard-stat-card">
					<div className="dashboard-stat-card__icon dashboard-stat-card__icon--primary">
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.5"
						>
							<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
							<rect x="9" y="3" width="6" height="4" rx="1" />
						</svg>
					</div>
					<div className="dashboard-stat-card__content">
						<span className="dashboard-stat-card__value">
							{stats.totalOrders}
						</span>
						<span className="dashboard-stat-card__label">
							Commandes totales
						</span>
					</div>
				</div>

				<div className="dashboard-stat-card">
					<div className="dashboard-stat-card__icon dashboard-stat-card__icon--success">
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.5"
						>
							<path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
							<polyline points="22 4 12 14.01 9 11.01" />
						</svg>
					</div>
					<div className="dashboard-stat-card__content">
						<span className="dashboard-stat-card__value">
							{stats.activeOrders}
						</span>
						<span className="dashboard-stat-card__label">
							Commandes actives
						</span>
					</div>
				</div>

				<div className="dashboard-stat-card">
					<div className="dashboard-stat-card__icon dashboard-stat-card__icon--warning">
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.5"
						>
							<circle cx="12" cy="12" r="10" />
							<polyline points="12 6 12 12 16 14" />
						</svg>
					</div>
					<div className="dashboard-stat-card__content">
						<span className="dashboard-stat-card__value">
							{stats.pendingOrders}
						</span>
						<span className="dashboard-stat-card__label">En attente</span>
					</div>
				</div>
			</div>

			{/* Recent Orders */}
			<div className="dashboard-section">
				<div className="dashboard-section__header">
					<h2 className="dashboard-section__title">Commandes récentes</h2>
					<Link to="/dashboard/orders" className="dashboard-section__link">
						Voir tout →
					</Link>
				</div>

				{loading ? (
					<div className="dashboard-loading">
						<div className="spinner"></div>
					</div>
				) : recentOrders.length === 0 ? (
					<div className="dashboard-empty">
						<div className="dashboard-empty__icon">
							<svg
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.5"
							>
								<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
								<rect x="9" y="3" width="6" height="4" rx="1" />
							</svg>
						</div>
						<h3>Aucune commande</h3>
						<p>Vous n'avez pas encore passé de commande.</p>
						<Link to="/dashboard/new-order" className="btn btn-primary">
							Passer une commande
						</Link>
					</div>
				) : (
					<div className="dashboard-orders-table">
						<table>
							<thead>
								<tr>
									<th>N° Commande</th>
									<th>Date</th>
									<th>Période</th>
									<th>Total</th>
									<th>Statut</th>
									<th></th>
								</tr>
							</thead>
							<tbody>
								{recentOrders.map((order) => (
									<tr key={order.id}>
										<td className="dashboard-orders-table__order-number">
											{order.orderNumber}
										</td>
										<td>
											{new Date(order.orderDate).toLocaleDateString("fr-FR")}
										</td>
										<td>
											{new Date(order.startDate).toLocaleDateString("fr-FR")} -{" "}
											{new Date(order.endDate).toLocaleDateString("fr-FR")}
										</td>
										<td className="dashboard-orders-table__total">
											{order.totalPrice?.toFixed(2)}€
										</td>
										<td>
											<span
												className={`badge badge-${getStatusClass(order.status)}`}
											>
												{getStatusLabel(order.status)}
											</span>
										</td>
										<td>
											<Link
												to={`/dashboard/orders/${order.orderNumber}`}
												className="dashboard-orders-table__view-btn"
											>
												Voir
											</Link>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</div>

			{/* Quick Actions */}
			<div className="dashboard-section">
				<h2 className="dashboard-section__title">Actions rapides</h2>
				<div className="dashboard-quick-actions">
					<Link to="/dashboard/new-order" className="dashboard-quick-action">
						<div className="dashboard-quick-action__icon">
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
						</div>
						<span>Nouvelle commande</span>
					</Link>

					<Link to="/dashboard/profile" className="dashboard-quick-action">
						<div className="dashboard-quick-action__icon">
							<svg
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.5"
							>
								<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
								<circle cx="12" cy="7" r="4" />
							</svg>
						</div>
						<span>Modifier mon profil</span>
					</Link>

					<Link to="/packs/linge-de-lit" className="dashboard-quick-action">
						<div className="dashboard-quick-action__icon">
							<svg
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.5"
							>
								<path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
							</svg>
						</div>
						<span>Voir les packs</span>
					</Link>
				</div>
			</div>
		</div>
	);
};

export default DashboardHome;
