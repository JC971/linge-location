import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import PackCard from "../components/PackCard";
import { packsService } from "../services/api";
import "./PacksPage.css";

const PacksPage = () => {
	const { categorySlug } = useParams();
	const [packs, setPacks] = useState([]);
	const [category, setCategory] = useState(null);
	const [loading, setLoading] = useState(true);

	const categoryInfo = {
		"linge-de-lit": {
			title: "Linge de Lit",
			description:
				"Parures complètes pour offrir un confort optimal à vos voyageurs. Du coton doux au lin lavé, trouvez le pack idéal.",
			icon: "🛏️",
			image:
				"https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1600&h=600&fit=crop",
		},
		"salle-de-bain": {
			title: "Salle de Bain",
			description:
				"Serviettes moelleuses, draps de bain et tapis pour une expérience spa dans chaque salle de bain.",
			icon: "🛁",
			image:
				"https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1600&h=600&fit=crop",
		},
		cuisine: {
			title: "Cuisine",
			description:
				"Torchons, essuie-mains et tabliers de qualité professionnelle pour une cuisine bien équipée.",
			icon: "🍳",
			image:
				"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&h=600&fit=crop",
		},
	};

	useEffect(() => {
		const loadPacks = async () => {
			setLoading(true);
			try {
				const data = await packsService.getPacks({ category: categorySlug });
				setPacks(data);
				setCategory(categoryInfo[categorySlug] || null);
			} catch (error) {
				console.error("Error loading packs:", error);
			} finally {
				setLoading(false);
			}
		};

		loadPacks();
	}, [categorySlug]);

	if (loading) {
		return (
			<div className="loading-overlay">
				<div className="spinner"></div>
			</div>
		);
	}

	if (!category) {
		return (
			<div className="packs-page">
				<div className="container">
					<div className="packs-page__empty">
						<h1>Catégorie non trouvée</h1>
						<p>Cette catégorie n'existe pas.</p>
						<Link to="/" className="btn btn-primary">
							Retour à l'accueil
						</Link>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="packs-page">
			{/* Hero Banner */}
			<section className="packs-hero">
				<img
					src={category.image}
					alt={category.title}
					className="packs-hero__image"
				/>
				<div className="packs-hero__overlay"></div>
				<div className="container packs-hero__content">
					<span className="packs-hero__icon">{category.icon}</span>
					<h1 className="packs-hero__title">{category.title}</h1>
					<p className="packs-hero__description">{category.description}</p>
				</div>
			</section>

			{/* Breadcrumb */}
			<div className="container">
				<nav className="breadcrumb">
					<Link to="/">Accueil</Link>
					<span className="breadcrumb__separator">/</span>
					<span>{category.title}</span>
				</nav>
			</div>

			{/* Packs Grid */}
			<section className="packs-content section">
				<div className="container">
					{packs.length === 0 ? (
						<div className="packs-page__empty">
							<p>Aucun pack disponible dans cette catégorie pour le moment.</p>
						</div>
					) : (
						<>
							<div className="packs-content__header">
								<p className="packs-content__count">
									{packs.length} pack{packs.length > 1 ? "s" : ""} disponible
									{packs.length > 1 ? "s" : ""}
								</p>
							</div>

							<div className="packs-grid">
								{packs.map((pack) => (
									<PackCard key={pack.id} pack={pack} />
								))}
							</div>
						</>
					)}
				</div>
			</section>

			{/* Info Section */}
			<section className="packs-info section">
				<div className="container">
					<div className="packs-info__grid">
						<div className="packs-info__item">
							<div className="packs-info__icon">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
								</svg>
							</div>
							<h3>Livraison incluse</h3>
							<p>
								Livraison et collecte à domicile comprises dans tous nos packs.
							</p>
						</div>
						<div className="packs-info__item">
							<div className="packs-info__icon">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
								</svg>
							</div>
							<h3>Échange facile</h3>
							<p>
								Besoin de changer ? On s'occupe de tout entre vos locations.
							</p>
						</div>
						<div className="packs-info__item">
							<div className="packs-info__icon">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							</div>
							<h3>Tarifs dégressifs</h3>
							<p>
								Plus la location est longue, plus le tarif journalier diminue.
							</p>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default PacksPage;
