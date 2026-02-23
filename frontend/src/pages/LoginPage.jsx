import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

const LoginPage = () => {
	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	const { login } = useAuth();
	const navigate = useNavigate();
	const location = useLocation();

	const from = location.state?.from?.pathname || "/dashboard";

	const handleChange = (e) => {
		setFormData((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
		setError("");
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError("");

		try {
			await login(formData.email, formData.password);
			navigate(from, { replace: true });
		} catch (err) {
			setError(err.message || "Erreur de connexion");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="auth-page">
			<div className="auth-page__visual">
				<img
					src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&h=1600&fit=crop"
					alt="Linge de maison"
					className="auth-page__image"
				/>
				<div className="auth-page__visual-overlay"></div>
				<div className="auth-page__visual-content">
					<blockquote className="auth-page__quote">
						"Un service impeccable qui nous simplifie la vie. Nos voyageurs
						adorent la qualité du linge."
					</blockquote>
					<cite className="auth-page__cite">
						— Marie D., Propriétaire à Nice
					</cite>
				</div>
			</div>

			<div className="auth-page__form-container">
				<div className="auth-page__form-wrapper">
					<Link to="/" className="auth-page__logo">
						<span className="auth-page__logo-icon">◊</span>
						<span className="auth-page__logo-text">Location De Linge</span>
					</Link>

					<div className="auth-page__header">
						<h1 className="auth-page__title">Bienvenue</h1>
						<p className="auth-page__subtitle">
							Connectez-vous à votre espace client
						</p>
					</div>

					{error && (
						<div className="auth-page__error">
							<svg
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
							>
								<circle cx="12" cy="12" r="10" />
								<line x1="12" y1="8" x2="12" y2="12" />
								<line x1="12" y1="16" x2="12.01" y2="16" />
							</svg>
							{error}
						</div>
					)}

					<form onSubmit={handleSubmit} className="auth-form">
						<div className="form-group">
							<label htmlFor="email" className="form-label">
								Adresse email
							</label>
							<input
								type="email"
								id="email"
								name="email"
								value={formData.email}
								onChange={handleChange}
								className="form-input"
								placeholder="votre@email.com"
								required
								autoComplete="email"
							/>
						</div>

						<div className="form-group">
							<div className="form-label-row">
								<label htmlFor="password" className="form-label">
									Mot de passe
								</label>
								<Link to="/forgot-password" className="form-link">
									Mot de passe oublié ?
								</Link>
							</div>
							<input
								type="password"
								id="password"
								name="password"
								value={formData.password}
								onChange={handleChange}
								className="form-input"
								placeholder="••••••••"
								required
								autoComplete="current-password"
							/>
						</div>

						<button
							type="submit"
							className="btn btn-accent btn-large auth-form__submit"
							disabled={loading}
						>
							{loading ? (
								<>
									<span className="spinner spinner--small"></span>
									Connexion...
								</>
							) : (
								"Se connecter"
							)}
						</button>
					</form>

					<div className="auth-page__divider">
						<span>ou</span>
					</div>

					<p className="auth-page__switch">
						Pas encore de compte ?{" "}
						<Link to="/register" className="auth-page__switch-link">
							Créer un compte
						</Link>
					</p>

					<div className="auth-page__demo">
						<p className="auth-page__demo-text">
							<strong>Compte de démonstration :</strong>
							<br />
							Email : demo@example.com
							<br />
							Mot de passe : demo123
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LoginPage;
