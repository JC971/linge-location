import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

const RegisterPage = () => {
	const [step, setStep] = useState(1);
	const [formData, setFormData] = useState({
		userType: "particulier",
		email: "",
		password: "",
		confirmPassword: "",
		firstName: "",
		lastName: "",
		phone: "",
		companyName: "",
		siret: "",
	});
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	const { register } = useAuth();
	const navigate = useNavigate();

	const handleChange = (e) => {
		setFormData((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
		setError("");
	};

	const handleTypeSelect = (type) => {
		setFormData((prev) => ({ ...prev, userType: type }));
	};

	const validateStep1 = () => {
		if (!formData.email || !formData.password || !formData.confirmPassword) {
			setError("Veuillez remplir tous les champs");
			return false;
		}
		if (formData.password.length < 6) {
			setError("Le mot de passe doit contenir au moins 6 caractères");
			return false;
		}
		if (formData.password !== formData.confirmPassword) {
			setError("Les mots de passe ne correspondent pas");
			return false;
		}
		return true;
	};

	const handleNext = () => {
		if (validateStep1()) {
			setStep(2);
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError("");

		try {
			await register(formData);
			navigate("/dashboard");
		} catch (err) {
			setError(err.message || "Erreur lors de l'inscription");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="auth-page">
			<div className="auth-page__visual">
				<img
					src="https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200&h=1600&fit=crop"
					alt="Linge de maison"
					className="auth-page__image"
				/>
				<div className="auth-page__visual-overlay"></div>
				<div className="auth-page__visual-content">
					<blockquote className="auth-page__quote">
						"En tant que conciergerie, LingeLocation nous permet d'offrir un
						service premium à nos clients."
					</blockquote>
					<cite className="auth-page__cite">
						— Thomas L., Conciergerie Côte d'Azur
					</cite>
				</div>
			</div>

			<div className="auth-page__form-container">
				<div className="auth-page__form-wrapper">
					<Link to="/" className="auth-page__logo">
						<span className="auth-page__logo-icon">◊</span>
						<span className="auth-page__logo-text">LingeLocation</span>
					</Link>

					<div className="auth-page__header">
						<h1 className="auth-page__title">Créer un compte</h1>
						<p className="auth-page__subtitle">
							{step === 1
								? "Choisissez votre type de compte et créez vos identifiants"
								: "Complétez vos informations personnelles"}
						</p>
					</div>

					{/* Progress Indicator */}
					<div className="auth-progress">
						<div className={`auth-progress__step ${step >= 1 ? "active" : ""}`}>
							<span className="auth-progress__number">1</span>
							<span className="auth-progress__label">Compte</span>
						</div>
						<div className="auth-progress__line"></div>
						<div className={`auth-progress__step ${step >= 2 ? "active" : ""}`}>
							<span className="auth-progress__number">2</span>
							<span className="auth-progress__label">Profil</span>
						</div>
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
						{step === 1 && (
							<>
								{/* Type Selection */}
								<div className="auth-type-selection">
									<button
										type="button"
										className={`auth-type-card ${formData.userType === "particulier" ? "active" : ""}`}
										onClick={() => handleTypeSelect("particulier")}
									>
										<svg
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="1.5"
										>
											<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
											<polyline points="9 22 9 12 15 12 15 22" />
										</svg>
										<span className="auth-type-card__title">Particulier</span>
										<span className="auth-type-card__desc">
											Location saisonnière personnelle
										</span>
									</button>
									<button
										type="button"
										className={`auth-type-card ${formData.userType === "professionnel" ? "active" : ""}`}
										onClick={() => handleTypeSelect("professionnel")}
									>
										<svg
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="1.5"
										>
											<path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
										</svg>
										<span className="auth-type-card__title">Professionnel</span>
										<span className="auth-type-card__desc">
											Agence, conciergerie, hôtel
										</span>
									</button>
								</div>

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
									/>
								</div>

								<div className="form-group">
									<label htmlFor="password" className="form-label">
										Mot de passe
									</label>
									<input
										type="password"
										id="password"
										name="password"
										value={formData.password}
										onChange={handleChange}
										className="form-input"
										placeholder="Minimum 6 caractères"
										required
									/>
								</div>

								<div className="form-group">
									<label htmlFor="confirmPassword" className="form-label">
										Confirmer le mot de passe
									</label>
									<input
										type="password"
										id="confirmPassword"
										name="confirmPassword"
										value={formData.confirmPassword}
										onChange={handleChange}
										className="form-input"
										placeholder="••••••••"
										required
									/>
								</div>

								<button
									type="button"
									className="btn btn-accent btn-large auth-form__submit"
									onClick={handleNext}
								>
									Continuer
								</button>
							</>
						)}

						{step === 2 && (
							<>
								<div className="form-row">
									<div className="form-group">
										<label htmlFor="firstName" className="form-label">
											Prénom
										</label>
										<input
											type="text"
											id="firstName"
											name="firstName"
											value={formData.firstName}
											onChange={handleChange}
											className="form-input"
											placeholder="Jean"
										/>
									</div>

									<div className="form-group">
										<label htmlFor="lastName" className="form-label">
											Nom
										</label>
										<input
											type="text"
											id="lastName"
											name="lastName"
											value={formData.lastName}
											onChange={handleChange}
											className="form-input"
											placeholder="Dupont"
										/>
									</div>
								</div>

								<div className="form-group">
									<label htmlFor="phone" className="form-label">
										Téléphone
									</label>
									<input
										type="tel"
										id="phone"
										name="phone"
										value={formData.phone}
										onChange={handleChange}
										className="form-input"
										placeholder="06 12 34 56 78"
									/>
								</div>

								{formData.userType === "professionnel" && (
									<>
										<div className="form-group">
											<label htmlFor="companyName" className="form-label">
												Nom de l'entreprise
											</label>
											<input
												type="text"
												id="companyName"
												name="companyName"
												value={formData.companyName}
												onChange={handleChange}
												className="form-input"
												placeholder="Ma Conciergerie SARL"
											/>
										</div>

										<div className="form-group">
											<label htmlFor="siret" className="form-label">
												Numéro SIRET
											</label>
											<input
												type="text"
												id="siret"
												name="siret"
												value={formData.siret}
												onChange={handleChange}
												className="form-input"
												placeholder="123 456 789 00012"
											/>
										</div>
									</>
								)}

								<div className="auth-form__buttons">
									<button
										type="button"
										className="btn btn-secondary"
										onClick={() => setStep(1)}
									>
										Retour
									</button>
									<button
										type="submit"
										className="btn btn-accent btn-large"
										disabled={loading}
									>
										{loading ? "Création..." : "Créer mon compte"}
									</button>
								</div>
							</>
						)}
					</form>

					<p className="auth-page__switch">
						Déjà un compte ?{" "}
						<Link to="/login" className="auth-page__switch-link">
							Se connecter
						</Link>
					</p>

					<p className="auth-page__terms">
						En créant un compte, vous acceptez nos{" "}
						<Link to="/cgv">Conditions Générales</Link> et notre{" "}
						<Link to="/privacy">Politique de Confidentialité</Link>.
					</p>
				</div>
			</div>
		</div>
	);
};

export default RegisterPage;
