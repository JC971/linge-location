import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { ordersService } from "../services/api";
import "./CheckoutPage.css";

const CheckoutPage = () => {
	const navigate = useNavigate();
	const { user, isAuthenticated } = useAuth();
	const { items, dates, subtotal, deliveryFee, total, rentalDays, clearCart } =
		useCart();

	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [step, setStep] = useState(1); // 1: Infos, 2: Confirmation

	const [deliveryInfo, setDeliveryInfo] = useState({
		firstName: user?.firstName || "",
		lastName: user?.lastName || "",
		email: user?.email || "",
		phone: user?.phone || "",
		address: user?.address || "",
		city: user?.city || "",
		postalCode: user?.postalCode || "",
	});

	// Mettre à jour les infos quand l'utilisateur se connecte
	useEffect(() => {
		if (user) {
			setDeliveryInfo((prev) => ({
				...prev,
				firstName: user.firstName || prev.firstName,
				lastName: user.lastName || prev.lastName,
				email: user.email || prev.email,
				phone: user.phone || prev.phone,
				address: user.address || prev.address,
				city: user.city || prev.city,
				postalCode: user.postalCode || prev.postalCode,
			}));
		}
	}, [user]);

	// Rediriger si panier vide
	useEffect(() => {
		if (items.length === 0) {
			navigate("/cart");
		}
	}, [items, navigate]);

	// Rediriger si pas de dates
	useEffect(() => {
		if (!dates.startDate || !dates.endDate) {
			navigate("/cart");
		}
	}, [dates, navigate]);

	const handleChange = (e) => {
		setDeliveryInfo((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
		setError("");
	};

	const validateStep1 = () => {
		const required = [
			"firstName",
			"lastName",
			"email",
			"phone",
			"address",
			"city",
			"postalCode",
		];
		for (const field of required) {
			if (!deliveryInfo[field]?.trim()) {
				setError("Veuillez remplir tous les champs obligatoires");
				return false;
			}
		}
		return true;
	};

	const handleContinue = () => {
		if (validateStep1()) {
			setStep(2);
		}
	};

	const handleSubmitOrder = async () => {
		if (!isAuthenticated) {
			// Sauvegarder les infos et rediriger vers login
			sessionStorage.setItem("checkoutInfo", JSON.stringify(deliveryInfo));
			navigate("/login", { state: { from: { pathname: "/checkout" } } });
			return;
		}

		setLoading(true);
		setError("");

		try {
			const orderData = {
				items: items.map((item) => ({
					packId: item.packId,
					quantity: item.quantity,
					color: item.color,
					size: item.size,
					pricePerDay: item.pack.pricePerDay,
				})),
				startDate: dates.startDate,
				endDate: dates.endDate,
				deliveryAddress: deliveryInfo.address,
				deliveryCity: deliveryInfo.city,
				deliveryPostalCode: deliveryInfo.postalCode,
			};

			const response = await ordersService.createOrder(orderData);

			// Vider le panier
			clearCart();

			// Rediriger vers la confirmation
			navigate(`/order-confirmation/${response.orderNumber}`);
		} catch (err) {
			setError(err.message || "Erreur lors de la création de la commande");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="checkout-page">
			<div className="container">
				<nav className="breadcrumb">
					<Link to="/">Accueil</Link>
					<span className="breadcrumb__separator">/</span>
					<Link to="/cart">Panier</Link>
					<span className="breadcrumb__separator">/</span>
					<span>Finaliser la commande</span>
				</nav>

				<h1 className="checkout-page__title">Finaliser la commande</h1>

				{/* Progress Steps */}
				<div className="checkout-steps">
					<div className={`checkout-step ${step >= 1 ? "active" : ""}`}>
						<span className="checkout-step__number">1</span>
						<span className="checkout-step__label">Livraison</span>
					</div>
					<div className="checkout-step__line"></div>
					<div className={`checkout-step ${step >= 2 ? "active" : ""}`}>
						<span className="checkout-step__number">2</span>
						<span className="checkout-step__label">Confirmation</span>
					</div>
				</div>

				{error && <div className="checkout-error">{error}</div>}

				<div className="checkout-grid">
					{/* Formulaire / Confirmation */}
					<div className="checkout-main">
						{step === 1 && (
							<div className="checkout-card">
								<h2>Informations de livraison</h2>

								{!isAuthenticated && (
									<div className="checkout-login-prompt">
										<p>Vous avez déjà un compte ?</p>
										<Link
											to="/login"
											state={{ from: { pathname: "/checkout" } }}
											className="btn btn-secondary"
										>
											Se connecter
										</Link>
									</div>
								)}

								<form className="checkout-form">
									<div className="form-row">
										<div className="form-group">
											<label className="form-label">Prénom *</label>
											<input
												type="text"
												name="firstName"
												value={deliveryInfo.firstName}
												onChange={handleChange}
												className="form-input"
												placeholder="Jean"
											/>
										</div>
										<div className="form-group">
											<label className="form-label">Nom *</label>
											<input
												type="text"
												name="lastName"
												value={deliveryInfo.lastName}
												onChange={handleChange}
												className="form-input"
												placeholder="Dupont"
											/>
										</div>
									</div>

									<div className="form-row">
										<div className="form-group">
											<label className="form-label">Email *</label>
											<input
												type="email"
												name="email"
												value={deliveryInfo.email}
												onChange={handleChange}
												className="form-input"
												placeholder="jean@exemple.com"
											/>
										</div>
										<div className="form-group">
											<label className="form-label">Téléphone *</label>
											<input
												type="tel"
												name="phone"
												value={deliveryInfo.phone}
												onChange={handleChange}
												className="form-input"
												placeholder="06 12 34 56 78"
											/>
										</div>
									</div>

									<div className="form-group">
										<label className="form-label">Adresse *</label>
										<input
											type="text"
											name="address"
											value={deliveryInfo.address}
											onChange={handleChange}
											className="form-input"
											placeholder="123 rue de la Paix"
										/>
									</div>

									<div className="form-row">
										<div className="form-group">
											<label className="form-label">Code postal *</label>
											<input
												type="text"
												name="postalCode"
												value={deliveryInfo.postalCode}
												onChange={handleChange}
												className="form-input"
												placeholder="75001"
											/>
										</div>
										<div className="form-group">
											<label className="form-label">Ville *</label>
											<input
												type="text"
												name="city"
												value={deliveryInfo.city}
												onChange={handleChange}
												className="form-input"
												placeholder="Paris"
											/>
										</div>
									</div>

									<button
										type="button"
										className="btn btn-accent btn-large checkout-form__submit"
										onClick={handleContinue}
									>
										Continuer
									</button>
								</form>
							</div>
						)}

						{step === 2 && (
							<div className="checkout-card">
								<h2>Confirmation de commande</h2>

								<div className="checkout-summary-section">
									<h3>Adresse de livraison</h3>
									<p>
										{deliveryInfo.firstName} {deliveryInfo.lastName}
										<br />
										{deliveryInfo.address}
										<br />
										{deliveryInfo.postalCode} {deliveryInfo.city}
										<br />
										{deliveryInfo.phone}
									</p>
									<button
										type="button"
										className="checkout-edit-btn"
										onClick={() => setStep(1)}
									>
										Modifier
									</button>
								</div>

								<div className="checkout-summary-section">
									<h3>Période de location</h3>
									<p>
										Du {new Date(dates.startDate).toLocaleDateString("fr-FR")}{" "}
										au {new Date(dates.endDate).toLocaleDateString("fr-FR")}
										<br />
										<strong>
											{rentalDays} jour{rentalDays > 1 ? "s" : ""}
										</strong>
									</p>
								</div>

								<div className="checkout-summary-section">
									<h3>Articles ({items.length})</h3>
									{items.map((item, index) => (
										<div key={index} className="checkout-item">
											<span className="checkout-item__name">
												{item.quantity}x {item.pack.name}
												{item.color && (
													<span className="checkout-item__option">
														{" "}
														- {item.color}
													</span>
												)}
												{item.size && (
													<span className="checkout-item__option">
														{" "}
														- {item.size}
													</span>
												)}
											</span>
											<span className="checkout-item__price">
												{(
													item.pack.pricePerDay *
													item.quantity *
													rentalDays
												).toFixed(2)}
												€
											</span>
										</div>
									))}
								</div>

								{!isAuthenticated && (
									<div className="checkout-auth-notice">
										<p>
											Pour finaliser votre commande, vous devez vous connecter
											ou créer un compte.
										</p>
										<div className="checkout-auth-buttons">
											<Link
												to="/login"
												state={{ from: { pathname: "/checkout" } }}
												className="btn btn-primary"
											>
												Se connecter
											</Link>
											<Link
												to="/register"
												state={{ from: { pathname: "/checkout" } }}
												className="btn btn-secondary"
											>
												Créer un compte
											</Link>
										</div>
									</div>
								)}

								{isAuthenticated && (
									<button
										type="button"
										className="btn btn-accent btn-large checkout-form__submit"
										onClick={handleSubmitOrder}
										disabled={loading}
									>
										{loading ? "Traitement..." : "Confirmer la commande"}
									</button>
								)}
							</div>
						)}
					</div>

					{/* Récapitulatif */}
					<div className="checkout-sidebar">
						<div className="checkout-card checkout-totals">
							<h3>Récapitulatif</h3>

							<div className="checkout-totals__row">
								<span>Sous-total</span>
								<span>{subtotal.toFixed(2)}€</span>
							</div>

							<div className="checkout-totals__row">
								<span>Livraison</span>
								<span>
									{deliveryFee === 0
										? "Gratuite"
										: `${deliveryFee.toFixed(2)}€`}
								</span>
							</div>

							{deliveryFee > 0 && (
								<div className="checkout-totals__hint">
									Livraison gratuite à partir de 100€
								</div>
							)}

							<div className="checkout-totals__divider"></div>

							<div className="checkout-totals__row checkout-totals__row--total">
								<span>Total</span>
								<span>{total.toFixed(2)}€</span>
							</div>

							<div className="checkout-totals__period">
								Pour {rentalDays} jour{rentalDays > 1 ? "s" : ""} de location
							</div>
						</div>

						<div className="checkout-card checkout-guarantees">
							<div className="checkout-guarantee">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
								</svg>
								<span>Paiement sécurisé</span>
							</div>
							<div className="checkout-guarantee">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
								</svg>
								<span>Livraison incluse</span>
							</div>
							<div className="checkout-guarantee">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<circle cx="12" cy="12" r="10" />
									<path d="M12 6v6l4 2" />
								</svg>
								<span>Annulation gratuite</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default CheckoutPage;
