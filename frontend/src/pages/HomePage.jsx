import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PackCard from "../components/PackCard";
import { packsService } from "../services/api";
import "./HomePage.css";
import imgAcceuil from "../assets/img/accueil.jpg";
import imgAcceuil2 from "../assets/img/accueil-2.jpg";
import imgCategorie1 from "../assets/img/categorie1.png";

const HomePage = () => {
	const [featuredPacks, setFeaturedPacks] = useState([]);
	const [categories, setCategories] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const loadData = async () => {
			try {
				const [packsData, categoriesData] = await Promise.all([
					packsService.getFeaturedPacks(),
					packsService.getCategories(),
				]);
				setFeaturedPacks(packsData);
				setCategories(categoriesData);
			} catch (error) {
				console.error("Error loading data:", error);
			} finally {
				setLoading(false);
			}
		};

		loadData();
	}, []);

	// Grouper les packs par catégorie
	const packsByCategory = categories.map((category) => ({
		...category,
		packs: featuredPacks.filter((pack) => pack.category_id === category.id),
	}));

	return (
		<div className="home">
			{/* Hero Section */}
			<section className="hero">
				<div className="hero__background">
					<div className="hero__gradient"></div>
					<div className="hero__pattern"></div>
				</div>

				<div className="container hero__content">
					<div className="hero__text">
						<span className="hero__subtitle">
							Location de linge de maison
							<br />
						</span>
						<h1 className="hero__title">
							Du linge d'exception
							<br />
							<span className="hero__title-accent">pour vos locations</span>
						</h1>
						<p className="hero__description">
							Offrez à vos voyageurs une expérience premium avec notre linge de
							maison de qualité hôtelière. Livraison, livraison last minute et
							collecte incluses.
						</p>
						<div className="hero__actions">
							<Link
								to="/packs/linge-de-lit"
								className="btn btn-accent btn-large"
							>
								Découvrir nos packs
							</Link>
							<Link to="/how-it-works" className="btn btn-secondary btn-large">
								Comment ça marche
							</Link>
						</div>
					</div>

					<div className="hero__visual">
						<div className="hero__image-stack">
							<div className="hero__image hero__image--1">
								<img
									src={imgAcceuil2}
									alt="Linge de lit premium"
								/>
							</div>
						
							<div className="hero__image hero__image--2">
								<img
									src={imgAcceuil}
									alt="Serviettes de qualité"
								/>
							</div>

							
						</div>
					</div>
				</div>

				<div className="hero__scroll-indicator">
					<span>Découvrir</span>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
					>
						<path d="M12 5v14M19 12l-7 7-7-7" />
					</svg>
				</div>
			</section>

			{/* Features Section */}
			<section className="features section">
				<div className="container">
					<div className="features__grid">
						<div className="feature">
							<div className="feature__icon">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
								</svg>
							</div>
							<h3 className="feature__title">Livraison et Collecte</h3>
							<p className="feature__text">
								Nous livrons et récupérons le linge directement à votre adresse.
								Aucun souci logistique.
							</p>
						</div>

						<div className="feature">
							<div className="feature__icon">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
								</svg>
							</div>
							<h3 className="feature__title">Qualité Hôtelière</h3>
							<p className="feature__text">
								Du linge de maison professionnel, doux et impeccable, comme dans
								les meilleurs hôtels.
							</p>
						</div>

						<div className="feature">
							<div className="feature__icon">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<circle cx="12" cy="12" r="10" />
									<path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
								</svg>
							</div>
							<h3 className="feature__title">Sans Engagement</h3>
							<p className="feature__text">
								Louez pour la durée de votre choix. Flexible et adapté à vos
								besoins saisonniers.
							</p>
						</div>

						<div className="feature">
							<div className="feature__icon">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
								</svg>
							</div>
							<h3 className="feature__title">Hygiène Garantie</h3>
							<p className="feature__text">
								Lavage professionnel à haute température et contrôle qualité
								rigoureux à chaque rotation.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Categories Section */}
			<section className="categories section">
				<div className="container">
					<div className="section-header">
						<span className="section-header__subtitle">Nos Collections</span>
						<h2 className="section-header__title">Tout pour votre intérieur</h2>
						<div className="divider divider-center"></div>
					</div>

					<div className="categories__grid">
						<Link
							to="/packs/linge-de-lit"
							className="category-card category-card--large"
						>
							<img
								src={imgCategorie1}
								alt="Linge de lit"
								className="category-card__image"
							/>
							<div className="category-card__overlay"></div>
							<div className="category-card__content">
								<span className="category-card__icon">🛏️</span>
								<h3 className="category-card__title">Linge de Lit</h3>
								<p className="category-card__text">
									Draps, housses, taies d'oreiller
								</p>
								<span className="category-card__cta">Explorer →</span>
							</div>
						</Link>

						<Link to="/packs/salle-de-bain" className="category-card">
							<img
								src="https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&h=400&fit=crop"
								alt="Salle de bain"
								className="category-card__image"
							/>
							<div className="category-card__overlay"></div>
							<div className="category-card__content">
								<span className="category-card__icon">🛁</span>
								<h3 className="category-card__title">Salle de Bain</h3>
								<p className="category-card__text">Serviettes, draps de bain</p>
								<span className="category-card__cta">Explorer →</span>
							</div>
						</Link>

						<Link to="/packs/cuisine" className="category-card">
							<img
								src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop"
								alt="Cuisine"
								className="category-card__image"
							/>
							<div className="category-card__overlay"></div>
							<div className="category-card__content">
								<span className="category-card__icon">🍳</span>
								<h3 className="category-card__title">Cuisine</h3>
								<p className="category-card__text">Torchons, essuie-mains</p>
								<span className="category-card__cta">Explorer →</span>
							</div>
						</Link>
					</div>
				</div>
			</section>

			{/* Packs Section */}
			{packsByCategory.map(
				(category) =>
					category.packs.length > 0 && (
						<section key={category.id} className="packs-section section">
							<div className="container">
								<div className="section-header section-header--left">
									<span className="section-header__subtitle">
										{category.icon}
									</span>
									<h2 className="section-header__title">{category.name}</h2>
									<div className="divider"></div>
								</div>

								<div className="packs-grid">
									{category.packs.map((pack) => (
										<PackCard key={pack.id} pack={pack} />
									))}
								</div>

								<div className="packs-section__more">
									<Link
										to={`/packs/${category.slug}`}
										className="btn btn-secondary"
									>
										Voir tous les packs {category.name.toLowerCase()}
									</Link>
								</div>
							</div>
						</section>
					),
			)}

			{/* Target Audience Section */}
			<section className="audience section">
				<div className="container">
					<div className="section-header">
						<span className="section-header__subtitle">Pour qui ?</span>
						<h2 className="section-header__title">
							Des solutions adaptées à chacun
						</h2>
						<div className="divider divider-center"></div>
					</div>

					<div className="audience__grid">
						<div className="audience-card">
							<div className="audience-card__icon">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
									<polyline points="9 22 9 12 15 12 15 22" />
								</svg>
							</div>
							<h3 className="audience-card__title">Particuliers</h3>
							<p className="audience-card__text">
								Vous louez votre résidence secondaire ou un bien en location
								saisonnière ? Offrez un confort optimal à vos voyageurs sans
								vous soucier de l'entretien du linge.
							</p>
							<ul className="audience-card__benefits">
								<li>Livraison avant l'arrivée des voyageurs</li>
								<li>Collecte après leur départ</li>
								<li>Linge toujours impeccable</li>
							</ul>
						</div>

						<div className="audience-card audience-card--featured">
							<div className="audience-card__badge">Offre Pro</div>
							<div className="audience-card__icon">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
								</svg>
							</div>
							<h3 className="audience-card__title">Professionnels</h3>
							<p className="audience-card__text">
								Agences de conciergerie, gestionnaires de biens, hôtels :
								optimisez votre logistique avec nos solutions sur-mesure et nos
								tarifs dégressifs.
							</p>
							<ul className="audience-card__benefits">
								<li>Tarifs préférentiels volume</li>
								<li>Facturation mensuelle</li>
								<li>Interlocuteur dédié</li>
							</ul>
							<Link to="/pro" className="btn btn-accent">
								Découvrir l'offre Pro
							</Link>
						</div>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="cta-section">
				<div className="cta-section__background"></div>
				<div className="container">
					<div className="cta-section__content">
						<h2 className="cta-section__title">
							Prêt à simplifier la gestion de votre linge ?
						</h2>
						<p className="cta-section__text">
							Créez votre compte en quelques minutes et passez votre première
							commande.
						</p>
						<div className="cta-section__actions">
							<Link to="/register" className="btn btn-accent btn-large">
								Créer mon compte
							</Link>
							<Link to="/contact" className="btn btn-secondary btn-large">
								Nous contacter
							</Link>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default HomePage;
