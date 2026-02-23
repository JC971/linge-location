import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { packsService } from "../services/api";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import "./PackDetailPage.css";

const PackDetailPage = () => {
	const { slug } = useParams();
	const navigate = useNavigate();
	const { addItem } = useCart();
	const { isAuthenticated } = useAuth();

	const [pack, setPack] = useState(null);
	const [loading, setLoading] = useState(true);
	const [quantity, setQuantity] = useState(1);
	const [selectedColor, setSelectedColor] = useState("");
	const [selectedSize, setSelectedSize] = useState("");
	const [addedToCart, setAddedToCart] = useState(false);

	const getPlaceholderImage = (categorySlug) => {
		const images = {
			"linge-de-lit":
				"https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&h=600&fit=crop",
			"salle-de-bain":
				"https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&h=600&fit=crop",
			cuisine:
				"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop",
		};
		return images[categorySlug] || images["linge-de-lit"];
	};

	useEffect(() => {
		const loadPack = async () => {
			setLoading(true);
			try {
				const data = await packsService.getPackBySlug(slug);
				setPack(data);

				if (data.availableColors?.length > 0) {
					setSelectedColor(data.availableColors[0]);
				}
				if (data.availableSizes?.length > 0) {
					setSelectedSize(data.availableSizes[0]);
				}
			} catch (error) {
				console.error("Error loading pack:", error);
			} finally {
				setLoading(false);
			}
		};

		loadPack();
	}, [slug]);

	const handleAddToCart = () => {
		if (!pack) return;

		addItem(pack, quantity, {
			color: selectedColor || null,
			size: selectedSize || null,
		});

		setAddedToCart(true);
		setTimeout(() => setAddedToCart(false), 3000);
	};

	const handleOrder = () => {
		handleAddToCart();
		if (isAuthenticated) {
			navigate("/cart");
		} else {
			navigate("/login", { state: { from: { pathname: "/cart" } } });
		}
	};

	const getColorHex = (colorName) => {
		const colors = {
			Blanc: "#FFFFFF",
			"Blanc Pur": "#FFFFFF",
			"Blanc Naturel": "#FAF8F5",
			Gris: "#9A958D",
			"Gris Perle": "#D4D0CA",
			"Gris Clair": "#E8E4DD",
			"Gris Souris": "#8B8680",
			"Gris Anthracite": "#3D3A36",
			"Gris Lin": "#C5BFB5",
			Bleu: "#6B8FAD",
			"Bleu Ciel": "#A8C5D9",
			"Bleu Marine": "#2C4A6B",
			"Bleu Orage": "#4A6B8A",
			"Bleu Océan": "#5B8FA8",
			"Bleu Indigo": "#3F5B7A",
			Beige: "#D4C4B0",
			Terracotta: "#C9846B",
			"Vert Sauge": "#9CAF88",
			"Vert Menthe": "#98D4BB",
			Taupe: "#8B7B6B",
		};
		return colors[colorName] || "#D4C4B0";
	};

	if (loading) {
		return (
			<div className="loading-overlay">
				<div className="spinner"></div>
			</div>
		);
	}

	if (!pack) {
		return (
			<div className="pack-detail">
				<div className="container">
					<div className="pack-detail__empty">
						<h1>Pack non trouvé</h1>
						<p>Ce pack n'existe pas ou n'est plus disponible.</p>
						<Link to="/" className="btn btn-primary">
							Retour à l'accueil
						</Link>
					</div>
				</div>
			</div>
		);
	}

	const imageUrl = pack.imageUrl || getPlaceholderImage(pack.categorySlug);

	return (
		<div className="pack-detail">
			<div className="container">
				<nav className="breadcrumb">
					<Link to="/">Accueil</Link>
					<span className="breadcrumb__separator">/</span>
					<Link to={`/packs/${pack.categorySlug}`}>{pack.categoryName}</Link>
					<span className="breadcrumb__separator">/</span>
					<span>{pack.name}</span>
				</nav>

				<div className="pack-detail__grid">
					<div className="pack-detail__gallery">
						<div className="pack-detail__main-image">
							<img src={imageUrl} alt={pack.name} />
							{pack.isFeatured && (
								<span className="pack-detail__badge">Populaire</span>
							)}
						</div>
					</div>

					<div className="pack-detail__info">
						<span className="pack-detail__category">{pack.categoryName}</span>
						<h1 className="pack-detail__title">{pack.name}</h1>

						<div className="pack-detail__price-block">
							<div className="pack-detail__price">
								<span className="pack-detail__price-value">
									{pack.pricePerDay?.toFixed(2)}€
								</span>
								<span className="pack-detail__price-unit">/jour</span>
							</div>
							{pack.pricePerWeek && (
								<div className="pack-detail__price-alt">
									ou {pack.pricePerWeek?.toFixed(2)}€/semaine
								</div>
							)}
							{pack.pricePerMonth && (
								<div className="pack-detail__price-alt">
									ou {pack.pricePerMonth?.toFixed(2)}€/mois
								</div>
							)}
						</div>

						<p className="pack-detail__description">{pack.description}</p>

						{pack.items && pack.items.length > 0 && (
							<div className="pack-detail__contents">
								<h3>Ce pack contient :</h3>
								<ul>
									{pack.items.map((item, index) => (
										<li key={index}>
											{item.quantity}x {item.name}
											{item.quality && (
												<span className="pack-detail__quality">
													{" "}
													({item.quality})
												</span>
											)}
										</li>
									))}
								</ul>
							</div>
						)}

						<div className="pack-detail__options">
							{pack.availableColors && pack.availableColors.length > 0 && (
								<div className="pack-detail__option">
									<label className="pack-detail__option-label">
										Couleur : <strong>{selectedColor}</strong>
									</label>
									<div className="pack-detail__colors">
										{pack.availableColors.map((color) => (
											<button
												key={color}
												type="button"
												className={`pack-detail__color-btn ${selectedColor === color ? "active" : ""}`}
												onClick={() => setSelectedColor(color)}
												title={color}
											>
												<span
													className="pack-detail__color-swatch"
													style={{ backgroundColor: getColorHex(color) }}
												/>
											</button>
										))}
									</div>
								</div>
							)}

							{pack.availableSizes && pack.availableSizes.length > 0 && (
								<div className="pack-detail__option">
									<label className="pack-detail__option-label">Taille</label>
									<div className="pack-detail__sizes">
										{pack.availableSizes.map((size) => (
											<button
												key={size}
												type="button"
												className={`pack-detail__size-btn ${selectedSize === size ? "active" : ""}`}
												onClick={() => setSelectedSize(size)}
											>
												{size}
											</button>
										))}
									</div>
								</div>
							)}

							<div className="pack-detail__option">
								<label className="pack-detail__option-label">Quantité</label>
								<div className="pack-detail__quantity">
									<button
										type="button"
										className="pack-detail__quantity-btn"
										onClick={() => setQuantity(Math.max(1, quantity - 1))}
										disabled={quantity <= 1}
									>
										−
									</button>
									<span className="pack-detail__quantity-value">
										{quantity}
									</span>
									<button
										type="button"
										className="pack-detail__quantity-btn"
										onClick={() => setQuantity(quantity + 1)}
									>
										+
									</button>
								</div>
							</div>
						</div>

						<div className="pack-detail__actions">
							<button
								className="btn btn-accent btn-large pack-detail__order-btn"
								onClick={handleOrder}
							>
								Commander maintenant
							</button>
							<button
								className={`btn btn-secondary btn-large pack-detail__cart-btn ${addedToCart ? "added" : ""}`}
								onClick={handleAddToCart}
							>
								{addedToCart ? (
									<>
										<svg
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="2"
										>
											<polyline points="20 6 9 17 4 12" />
										</svg>
										Ajouté au panier
									</>
								) : (
									"Ajouter au panier"
								)}
							</button>
						</div>

						<div className="pack-detail__features">
							<div className="pack-detail__feature">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
								</svg>
								<span>Livraison gratuite dès 100€</span>
							</div>
							<div className="pack-detail__feature">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
								</svg>
								<span>Hygiène garantie</span>
							</div>
							<div className="pack-detail__feature">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<circle cx="12" cy="12" r="10" />
									<path d="M12 6v6l4 2" />
								</svg>
								<span>Sans engagement</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PackDetailPage;
