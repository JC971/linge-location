import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import "./CartPage.css";

const CartPage = () => {
	const {
		items,
		dates,
		rentalDays,
		subtotal,
		deliveryFee,
		total,
		updateQuantity,
		removeItem,
		setRentalDates,
		calculateItemPrice,
		isEmpty,
	} = useCart();
	const { isAuthenticated } = useAuth();
	const navigate = useNavigate();

	const [startDate, setStartDate] = useState(dates.startDate || "");
	const [endDate, setEndDate] = useState(dates.endDate || "");

	const handleDateChange = () => {
		if (startDate && endDate) {
			setRentalDates(startDate, endDate);
		}
	};

	const handleCheckout = () => {
		if (!startDate || !endDate) {
			alert("Veuillez sélectionner les dates de location");
			return;
		}

		setRentalDates(startDate, endDate);

		if (isAuthenticated) {
			navigate("/checkout");
		} else {
			navigate("/login", { state: { from: { pathname: "/checkout" } } });
		}
	};

	// Formater la date pour l'input
	const today = new Date().toISOString().split("T")[0];

	if (isEmpty) {
		return (
			<div className="cart-page">
				<div className="container">
					<div className="cart-empty">
						<div className="cart-empty__icon">
							<svg
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.5"
							>
								<path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
								<line x1="3" y1="6" x2="21" y2="6" />
								<path d="M16 10a4 4 0 01-8 0" />
							</svg>
						</div>
						<h1 className="cart-empty__title">Votre panier est vide</h1>
						<p className="cart-empty__text">
							Découvrez nos packs de linge de maison pour vos locations.
						</p>
						<Link to="/packs/linge-de-lit" className="btn btn-accent btn-large">
							Voir nos packs
						</Link>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="cart-page">
			<div className="container">
				<h1 className="cart-page__title">Votre panier</h1>

				<div className="cart-page__grid">
					{/* Cart Items */}
					<div className="cart-items">
						{items.map((item, index) => {
							const unitPrice = calculateItemPrice(item);
							const lineTotal = unitPrice * item.quantity * (rentalDays || 1);

							return (
								<div
									key={`${item.packId}-${item.color}-${item.size}-${index}`}
									className="cart-item"
								>
									<div className="cart-item__image">
										<img
											src={
												item.pack.imageUrl ||
												"https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=200&h=150&fit=crop"
											}
											alt={item.pack.name}
										/>
									</div>

									<div className="cart-item__details">
										<Link
											to={`/pack/${item.pack.slug}`}
											className="cart-item__name"
										>
											{item.pack.name}
										</Link>

										<div className="cart-item__options">
											{item.color && <span>Couleur : {item.color}</span>}
											{item.size && <span>Taille : {item.size}</span>}
										</div>

										<div className="cart-item__price-unit">
											{unitPrice.toFixed(2)}€ / jour
										</div>
									</div>

									<div className="cart-item__quantity">
										<button
											type="button"
											onClick={() =>
												updateQuantity(item.packId, item.quantity - 1, {
													color: item.color,
													size: item.size,
												})
											}
										>
											−
										</button>
										<span>{item.quantity}</span>
										<button
											type="button"
											onClick={() =>
												updateQuantity(item.packId, item.quantity + 1, {
													color: item.color,
													size: item.size,
												})
											}
										>
											+
										</button>
									</div>

									<div className="cart-item__total">
										{lineTotal.toFixed(2)}€
										{rentalDays > 0 && (
											<span className="cart-item__days">
												pour {rentalDays} jour{rentalDays > 1 ? "s" : ""}
											</span>
										)}
									</div>

									<button
										type="button"
										className="cart-item__remove"
										onClick={() =>
											removeItem(item.packId, {
												color: item.color,
												size: item.size,
											})
										}
										aria-label="Supprimer"
									>
										<svg
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="2"
										>
											<line x1="18" y1="6" x2="6" y2="18" />
											<line x1="6" y1="6" x2="18" y2="18" />
										</svg>
									</button>
								</div>
							);
						})}
					</div>

					{/* Order Summary */}
					<div className="cart-summary">
						<div className="cart-summary__card">
							<h2 className="cart-summary__title">Récapitulatif</h2>

							{/* Date Selection */}
							<div className="cart-summary__dates">
								<h3>Dates de location</h3>
								<div className="cart-summary__date-inputs">
									<div className="form-group">
										<label className="form-label">Début</label>
										<input
											type="date"
											className="form-input"
											value={startDate}
											onChange={(e) => setStartDate(e.target.value)}
											onBlur={handleDateChange}
											min={today}
										/>
									</div>
									<div className="form-group">
										<label className="form-label">Fin</label>
										<input
											type="date"
											className="form-input"
											value={endDate}
											onChange={(e) => setEndDate(e.target.value)}
											onBlur={handleDateChange}
											min={startDate || today}
										/>
									</div>
								</div>
								{rentalDays > 0 && (
									<p className="cart-summary__duration">
										Durée :{" "}
										<strong>
											{rentalDays} jour{rentalDays > 1 ? "s" : ""}
										</strong>
									</p>
								)}
							</div>

							<div className="cart-summary__lines">
								<div className="cart-summary__line">
									<span>Sous-total</span>
									<span>{subtotal.toFixed(2)}€</span>
								</div>
								<div className="cart-summary__line">
									<span>Livraison</span>
									<span>
										{deliveryFee === 0 ? (
											<span className="cart-summary__free">Gratuite</span>
										) : (
											`${deliveryFee.toFixed(2)}€`
										)}
									</span>
								</div>
								{deliveryFee > 0 && (
									<p className="cart-summary__delivery-note">
										Livraison gratuite à partir de 100€
									</p>
								)}
							</div>

							<div className="cart-summary__total">
								<span>Total</span>
								<span className="cart-summary__total-value">
									{total.toFixed(2)}€
								</span>
							</div>

							<button
								className="btn btn-accent btn-large cart-summary__checkout"
								onClick={handleCheckout}
								disabled={!startDate || !endDate}
							>
								{isAuthenticated ? "Passer la commande" : "Continuer"}
							</button>

							{!isAuthenticated && (
								<p className="cart-summary__login-note">
									Vous devrez vous connecter pour finaliser votre commande.
								</p>
							)}

							<Link to="/packs/linge-de-lit" className="cart-summary__continue">
								← Continuer mes achats
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default CartPage;
