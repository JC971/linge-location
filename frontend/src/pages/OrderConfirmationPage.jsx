import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ordersService } from "../services/api";
import "./OrderConfirmationPage.css";

const OrderConfirmationPage = () => {
	const { orderNumber } = useParams();
	const [order, setOrder] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const loadOrder = async () => {
			try {
				const data = await ordersService.getOrderByNumber(orderNumber);
				setOrder(data);
			} catch (error) {
				console.error("Erreur chargement commande:", error);
			} finally {
				setLoading(false);
			}
		};

		loadOrder();
	}, [orderNumber]);

	if (loading) {
		return (
			<div className="loading-overlay">
				<div className="spinner"></div>
			</div>
		);
	}

	return (
		<div className="confirmation-page">
			<div className="container">
				<div className="confirmation-card">
					<div className="confirmation-icon">
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
						>
							<path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
							<polyline points="22 4 12 14.01 9 11.01" />
						</svg>
					</div>

					<h1>Commande confirmée !</h1>
					<p className="confirmation-message">
						Merci pour votre commande. Un email de confirmation a été envoyé.
					</p>

					<div className="confirmation-order-number">
						<span>Numéro de commande</span>
						<strong>{orderNumber}</strong>
					</div>

					{order && (
						<div className="confirmation-details">
							<div className="confirmation-detail">
								<span>Période de location</span>
								<strong>
									{new Date(order.startDate).toLocaleDateString("fr-FR")} -{" "}
									{new Date(order.endDate).toLocaleDateString("fr-FR")}
								</strong>
							</div>
							<div className="confirmation-detail">
								<span>Total</span>
								<strong>{order.totalPrice?.toFixed(2)}€</strong>
							</div>
						</div>
					)}

					<div className="confirmation-actions">
						<Link to="/dashboard/orders" className="btn btn-primary">
							Voir mes commandes
						</Link>
						<Link to="/" className="btn btn-secondary">
							Retour à l'accueil
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default OrderConfirmationPage;
