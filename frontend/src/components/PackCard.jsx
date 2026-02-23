import { Link } from "react-router-dom";
import "./PackCard.css";

const PackCard = ({ pack, showCategory = false }) => {
	// Images de placeholder selon la catégorie
	const getPlaceholderImage = (categorySlug) => {
		const images = {
			"linge-de-lit":
				"https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=400&fit=crop",
			"salle-de-bain":
				"https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&h=400&fit=crop",
			cuisine:
				"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
		};
		return images[categorySlug] || images["linge-de-lit"];
	};

	const imageUrl = pack.imageUrl || getPlaceholderImage(pack.categorySlug);

	return (
		<article className="pack-card">
			<Link to={`/pack/${pack.slug}`} className="pack-card__link">
				<div className="pack-card__image-wrapper">
					<img
						src={imageUrl}
						alt={pack.name}
						className="pack-card__image"
						loading="lazy"
					/>
					{pack.isFeatured && (
						<span className="pack-card__badge">Populaire</span>
					)}
					<div className="pack-card__overlay">
						<span className="pack-card__cta">Découvrir</span>
					</div>
				</div>

				<div className="pack-card__content">
					{showCategory && pack.categoryName && (
						<span className="pack-card__category">{pack.categoryName}</span>
					)}

					<h3 className="pack-card__title">{pack.name}</h3>

					<p className="pack-card__description">
						{pack.shortDescription || pack.description?.substring(0, 100)}
					</p>

					<div className="pack-card__footer">
						<div className="pack-card__price">
							<span className="pack-card__price-value">
								{pack.pricePerDay?.toFixed(2)}€
							</span>
							<span className="pack-card__price-unit">/jour</span>
						</div>

						{pack.availableColors && pack.availableColors.length > 0 && (
							<div className="pack-card__colors">
								{pack.availableColors.slice(0, 4).map((color, index) => (
									<span
										key={index}
										className="pack-card__color-dot"
										title={color}
										style={{
											backgroundColor: getColorHex(color),
										}}
									/>
								))}
								{pack.availableColors.length > 4 && (
									<span className="pack-card__color-more">
										+{pack.availableColors.length - 4}
									</span>
								)}
							</div>
						)}
					</div>
				</div>
			</Link>
		</article>
	);
};

// Helper pour convertir les noms de couleurs en hex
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
		"Blanc/Rouge": "linear-gradient(135deg, #FFFFFF 50%, #C9746B 50%)",
		"Blanc/Bleu": "linear-gradient(135deg, #FFFFFF 50%, #6B8FAD 50%)",
		"Blanc/Vert": "linear-gradient(135deg, #FFFFFF 50%, #9CAF88 50%)",
		"Blanc/Noir": "linear-gradient(135deg, #FFFFFF 50%, #3D3A36 50%)",
	};
	return colors[colorName] || "#D4C4B0";
};

export default PackCard;
