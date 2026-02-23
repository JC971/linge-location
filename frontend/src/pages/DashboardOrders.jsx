import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ordersService } from "../services/api";
import "./DashboardOrders.css";

const DashboardOrders = () => {
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);
	const [filter, setFilter] = useState("all");

	useEffect(() => {
		const loadOrders = async () => {
			try {
				const data = await ordersService.getOrders();
				setOrders(data);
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

	const filteredOrders = orders.filter((order) => {
		if (filter === "all") return true;
		if (filter === "active")
			return ["confirmee", "preparee", "livree", "en_cours"].includes(
				order.status,
			);
		if (filter === "pending") return order.status === "en_attente";
		if (filter === "completed") return ["retournee"].includes(order.status);
		if (filter === "cancelled") return order.status === "annulee";
		return true;
	});

	const handleCancelOrder = async (orderNumber) => {
		if (!window.confirm("Êtes-vous sûr de vouloir annuler cette commande ?")) {
			return;
		}

		try {
			await ordersService.cancelOrder(orderNumber);
			setOrders(
				orders.map((order) =>
					order.orderNumber === orderNumber
						? { ...order, status: "annulee" }
						: order,
				),
			);
		} catch (error) {
			alert(error.message || "Erreur lors de l'annulation");
		}
	};

	if (loading) {
		return (
			<div className="dashboard-orders">
				<div className="dashboard-loading">
					<div className="spinner"></div>
				</div>
			</div>
		);
	}

	return (
		<div className="dashboard-orders">
			<div className="dashboard-orders__header">
				<h1 className="dashboard-orders__title">Mes commandes</h1>
				<Link to="/dashboard/new-order" className="btn btn-accent">
					Nouvelle commande
				</Link>
			</div>

			{/* Filters */}
			<div className="dashboard-orders__filters">
				<button
					className={`dashboard-orders__filter ${filter === "all" ? "active" : ""}`}
					onClick={() => setFilter("all")}
				>
					Toutes ({orders.length})
				</button>
				<button
					className={`dashboard-orders__filter ${filter === "active" ? "active" : ""}`}
					onClick={() => setFilter("active")}
				>
					Actives (
					{
						orders.filter((o) =>
							["confirmee", "preparee", "livree", "en_cours"].includes(
								o.status,
							),
						).length
					}
					)
				</button>
				<button
					className={`dashboard-orders__filter ${filter === "pending" ? "active" : ""}`}
					onClick={() => setFilter("pending")}
				>
					En attente ({orders.filter((o) => o.status === "en_attente").length})
				</button>
				<button
					className={`dashboard-orders__filter ${filter === "completed" ? "active" : ""}`}
					onClick={() => setFilter("completed")}
				>
					Terminées ({orders.filter((o) => o.status === "retournee").length})
				</button>
				<button
					className={`dashboard-orders__filter ${filter === "cancelled" ? "active" : ""}`}
					onClick={() => setFilter("cancelled")}
				>
					Annulées ({orders.filter((o) => o.status === "annulee").length})
				</button>
			</div>

			{/* Orders List */}
			{filteredOrders.length === 0 ? (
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
					<p>
						{filter === "all"
							? "Vous n'avez pas encore passé de commande."
							: "Aucune commande ne correspond à ce filtre."}
					</p>
					{filter === "all" && (
						<Link to="/dashboard/new-order" className="btn btn-primary">
							Passer une commande
						</Link>
					)}
				</div>
			) : (
				<div className="dashboard-orders__list">
					{filteredOrders.map((order) => (
						<div key={order.id} className="order-card">
							<div className="order-card__header">
								<div className="order-card__info">
									<span className="order-card__number">
										{order.orderNumber}
									</span>
									<span className="order-card__date">
										Commandé le{" "}
										{new Date(order.orderDate).toLocaleDateString("fr-FR", {
											day: "numeric",
											month: "long",
											year: "numeric",
										})}
									</span>
								</div>
								<span className={`badge badge-${getStatusClass(order.status)}`}>
									{getStatusLabel(order.status)}
								</span>
							</div>

							<div className="order-card__body">
								<div className="order-card__dates">
									<div className="order-card__date-item">
										<span className="order-card__date-label">Début</span>
										<span className="order-card__date-value">
											{new Date(order.startDate).toLocaleDateString("fr-FR")}
										</span>
									</div>
									<div className="order-card__date-arrow">→</div>
									<div className="order-card__date-item">
										<span className="order-card__date-label">Fin</span>
										<span className="order-card__date-value">
											{new Date(order.endDate).toLocaleDateString("fr-FR")}
										</span>
									</div>
								</div>

								<div className="order-card__items">
									{order.items?.slice(0, 3).map((item, index) => (
										<div key={index} className="order-card__item">
											<span className="order-card__item-qty">
												{item.quantity}x
											</span>
											<span className="order-card__item-name">
												{item.packName}
											</span>
											{item.colorChoice && (
												<span className="order-card__item-option">
													({item.colorChoice})
												</span>
											)}
										</div>
									))}
									{order.items?.length > 3 && (
										<span className="order-card__items-more">
											+{order.items.length - 3} autre(s)
										</span>
									)}
								</div>
							</div>

							<div className="order-card__footer">
								<div className="order-card__total">
									<span className="order-card__total-label">Total</span>
									<span className="order-card__total-value">
										{order.totalPrice?.toFixed(2)}€
									</span>
								</div>

								<div className="order-card__actions">
									{order.status === "en_attente" &&
										order.paymentStatus === "en_attente" && (
											<Link
												to={`/dashboard/orders/${order.orderNumber}/pay`}
												className="btn btn-accent btn-small"
											>
												Payer
											</Link>
										)}
									<Link
										to={`/dashboard/orders/${order.orderNumber}`}
										className="btn btn-secondary btn-small"
									>
										Détails
									</Link>
									{["en_attente", "confirmee"].includes(order.status) && (
										<button
											className="btn btn-small order-card__cancel-btn"
											onClick={() => handleCancelOrder(order.orderNumber)}
										>
											Annuler
										</button>
									)}
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default DashboardOrders;
