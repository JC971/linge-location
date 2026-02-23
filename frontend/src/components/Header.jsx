import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "./Header.css";

const Header = () => {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const { isAuthenticated, user, logout } = useAuth();
	const { itemCount } = useCart();
	const location = useLocation();
	const navigate = useNavigate();

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 50);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		setIsMobileMenuOpen(false);
	}, [location]);

	const handleLogout = () => {
		logout();
		navigate("/");
	};

	const isActive = (path) => location.pathname === path;

	return (
		<header className={`header ${isScrolled ? "header--scrolled" : ""}`}>
			<div className="header__container">
				{/* Logo */}
				<Link to="/" className="header__logo">
					<span className="header__logo-icon">◊</span>
					<span className="header__logo-text">Laurence location de linge</span>
				</Link>

				{/* Navigation Desktop */}
				<nav className="header__nav">
					<Link
						to="/packs/linge-de-lit"
						className={`header__nav-link ${isActive("/packs/linge-de-lit") ? "active" : ""}`}
					>
						Linge de Lit
					</Link>
					<Link
						to="/packs/salle-de-bain"
						className={`header__nav-link ${isActive("/packs/salle-de-bain") ? "active" : ""}`}
					>
						Salle de Bain
					</Link>
					<Link
						to="/packs/cuisine"
						className={`header__nav-link ${isActive("/packs/cuisine") ? "active" : ""}`}
					>
						Cuisine
					</Link>
				</nav>

				{/* Actions */}
				<div className="header__actions">
					{/* Panier */}
					<Link to="/cart" className="header__cart">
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
						{itemCount > 0 && (
							<span className="header__cart-count">{itemCount}</span>
						)}
					</Link>

					{/* Compte */}
					{isAuthenticated ? (
						<div className="header__account">
							<button className="header__account-btn">
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
								>
									<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
									<circle cx="12" cy="7" r="4" />
								</svg>
								<span className="header__account-name">
									{user?.firstName || "Mon compte"}
								</span>
							</button>
							<div className="header__dropdown">
								<Link to="/dashboard" className="header__dropdown-item">
									Tableau de bord
								</Link>
								<Link to="/dashboard/orders" className="header__dropdown-item">
									Mes commandes
								</Link>
								<Link to="/dashboard/profile" className="header__dropdown-item">
									Mon profil
								</Link>
								<hr className="header__dropdown-divider" />
								<button
									onClick={handleLogout}
									className="header__dropdown-item header__dropdown-item--logout"
								>
									Déconnexion
								</button>
							</div>
						</div>
					) : (
						<Link to="/login" className="header__login-btn">
							Connexion
						</Link>
					)}

					{/* Mobile Menu Toggle */}
					<button
						className={`header__mobile-toggle ${isMobileMenuOpen ? "active" : ""}`}
						onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
						aria-label="Menu"
					>
						<span></span>
						<span></span>
						<span></span>
					</button>
				</div>
			</div>

			{/* Mobile Menu */}
			<div className={`header__mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
				<nav className="header__mobile-nav">
					<Link to="/packs/linge-de-lit" className="header__mobile-link">
						Linge de Lit
					</Link>
					<Link to="/packs/salle-de-bain" className="header__mobile-link">
						Salle de Bain
					</Link>
					<Link to="/packs/cuisine" className="header__mobile-link">
						Cuisine
					</Link>
					<hr className="header__mobile-divider" />
					{isAuthenticated ? (
						<>
							<Link to="/dashboard" className="header__mobile-link">
								Tableau de bord
							</Link>
							<Link to="/dashboard/orders" className="header__mobile-link">
								Mes commandes
							</Link>
							<button
								onClick={handleLogout}
								className="header__mobile-link header__mobile-link--logout"
							>
								Déconnexion
							</button>
						</>
					) : (
						<>
							<Link to="/login" className="header__mobile-link">
								Connexion
							</Link>
							<Link to="/register" className="header__mobile-link">
								Inscription
							</Link>
						</>
					)}
				</nav>
			</div>
		</header>
	);
};

export default Header;
