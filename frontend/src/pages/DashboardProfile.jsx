import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { authService } from "../services/api";
import "./DashboardProfile.css";

const DashboardProfile = () => {
	const { user, updateProfile } = useAuth();

	const [activeTab, setActiveTab] = useState("info");
	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState("");
	const [error, setError] = useState("");

	// Formulaire informations personnelles
	const [profileData, setProfileData] = useState({
		firstName: user?.firstName || "",
		lastName: user?.lastName || "",
		phone: user?.phone || "",
		address: user?.address || "",
		city: user?.city || "",
		postalCode: user?.postalCode || "",
		companyName: user?.companyName || "",
		siret: user?.siret || "",
	});

	// Formulaire mot de passe
	const [passwordData, setPasswordData] = useState({
		currentPassword: "",
		newPassword: "",
		confirmPassword: "",
	});

	const handleProfileChange = (e) => {
		setProfileData((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
		setError("");
		setSuccess("");
	};

	const handlePasswordChange = (e) => {
		setPasswordData((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
		setError("");
		setSuccess("");
	};

	const handleProfileSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError("");
		setSuccess("");

		try {
			await updateProfile(profileData);
			setSuccess("Profil mis à jour avec succès");
		} catch (err) {
			setError(err.message || "Erreur lors de la mise à jour");
		} finally {
			setLoading(false);
		}
	};

	const handlePasswordSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError("");
		setSuccess("");

		if (passwordData.newPassword !== passwordData.confirmPassword) {
			setError("Les mots de passe ne correspondent pas");
			setLoading(false);
			return;
		}

		if (passwordData.newPassword.length < 6) {
			setError("Le nouveau mot de passe doit contenir au moins 6 caractères");
			setLoading(false);
			return;
		}

		try {
			await authService.changePassword(
				passwordData.currentPassword,
				passwordData.newPassword,
			);
			setSuccess("Mot de passe modifié avec succès");
			setPasswordData({
				currentPassword: "",
				newPassword: "",
				confirmPassword: "",
			});
		} catch (err) {
			setError(err.message || "Erreur lors du changement de mot de passe");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="dashboard-profile">
			<h1 className="dashboard-profile__title">Mon profil</h1>

			{/* Tabs */}
			<div className="dashboard-profile__tabs">
				<button
					className={`dashboard-profile__tab ${activeTab === "info" ? "active" : ""}`}
					onClick={() => setActiveTab("info")}
				>
					Informations personnelles
				</button>
				<button
					className={`dashboard-profile__tab ${activeTab === "password" ? "active" : ""}`}
					onClick={() => setActiveTab("password")}
				>
					Mot de passe
				</button>
			</div>

			{/* Messages */}
			{success && (
				<div className="dashboard-profile__message dashboard-profile__message--success">
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
					>
						<path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
						<polyline points="22 4 12 14.01 9 11.01" />
					</svg>
					{success}
				</div>
			)}

			{error && (
				<div className="dashboard-profile__message dashboard-profile__message--error">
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

			{/* Informations personnelles */}
			{activeTab === "info" && (
				<form
					onSubmit={handleProfileSubmit}
					className="dashboard-profile__form"
				>
					<div className="dashboard-profile__card">
						<h2 className="dashboard-profile__card-title">
							Informations de base
						</h2>

						<div className="form-row">
							<div className="form-group">
								<label htmlFor="firstName" className="form-label">
									Prénom
								</label>
								<input
									type="text"
									id="firstName"
									name="firstName"
									value={profileData.firstName}
									onChange={handleProfileChange}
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
									value={profileData.lastName}
									onChange={handleProfileChange}
									className="form-input"
									placeholder="Dupont"
								/>
							</div>
						</div>

						<div className="form-group">
							<label htmlFor="email" className="form-label">
								Email
							</label>
							<input
								type="email"
								id="email"
								value={user?.email || ""}
								className="form-input"
								disabled
							/>
							<span className="form-hint">
								L'email ne peut pas être modifié
							</span>
						</div>

						<div className="form-group">
							<label htmlFor="phone" className="form-label">
								Téléphone
							</label>
							<input
								type="tel"
								id="phone"
								name="phone"
								value={profileData.phone}
								onChange={handleProfileChange}
								className="form-input"
								placeholder="06 12 34 56 78"
							/>
						</div>
					</div>

					<div className="dashboard-profile__card">
						<h2 className="dashboard-profile__card-title">
							Adresse de livraison
						</h2>

						<div className="form-group">
							<label htmlFor="address" className="form-label">
								Adresse
							</label>
							<input
								type="text"
								id="address"
								name="address"
								value={profileData.address}
								onChange={handleProfileChange}
								className="form-input"
								placeholder="123 rue de la Paix"
							/>
						</div>

						<div className="form-row">
							<div className="form-group">
								<label htmlFor="postalCode" className="form-label">
									Code postal
								</label>
								<input
									type="text"
									id="postalCode"
									name="postalCode"
									value={profileData.postalCode}
									onChange={handleProfileChange}
									className="form-input"
									placeholder="75001"
								/>
							</div>

							<div className="form-group">
								<label htmlFor="city" className="form-label">
									Ville
								</label>
								<input
									type="text"
									id="city"
									name="city"
									value={profileData.city}
									onChange={handleProfileChange}
									className="form-input"
									placeholder="Paris"
								/>
							</div>
						</div>
					</div>

					{user?.userType === "professionnel" && (
						<div className="dashboard-profile__card">
							<h2 className="dashboard-profile__card-title">
								Informations professionnelles
							</h2>

							<div className="form-group">
								<label htmlFor="companyName" className="form-label">
									Nom de l'entreprise
								</label>
								<input
									type="text"
									id="companyName"
									name="companyName"
									value={profileData.companyName}
									onChange={handleProfileChange}
									className="form-input"
									placeholder="Ma Société SARL"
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
									value={profileData.siret}
									onChange={handleProfileChange}
									className="form-input"
									placeholder="123 456 789 00012"
								/>
							</div>
						</div>
					)}

					<div className="dashboard-profile__actions">
						<button
							type="submit"
							className="btn btn-accent btn-large"
							disabled={loading}
						>
							{loading ? "Enregistrement..." : "Enregistrer les modifications"}
						</button>
					</div>
				</form>
			)}

			{/* Mot de passe */}
			{activeTab === "password" && (
				<form
					onSubmit={handlePasswordSubmit}
					className="dashboard-profile__form"
				>
					<div className="dashboard-profile__card">
						<h2 className="dashboard-profile__card-title">
							Changer le mot de passe
						</h2>

						<div className="form-group">
							<label htmlFor="currentPassword" className="form-label">
								Mot de passe actuel
							</label>
							<input
								type="password"
								id="currentPassword"
								name="currentPassword"
								value={passwordData.currentPassword}
								onChange={handlePasswordChange}
								className="form-input"
								placeholder="••••••••"
								required
							/>
						</div>

						<div className="form-group">
							<label htmlFor="newPassword" className="form-label">
								Nouveau mot de passe
							</label>
							<input
								type="password"
								id="newPassword"
								name="newPassword"
								value={passwordData.newPassword}
								onChange={handlePasswordChange}
								className="form-input"
								placeholder="Minimum 6 caractères"
								required
							/>
						</div>

						<div className="form-group">
							<label htmlFor="confirmPassword" className="form-label">
								Confirmer le nouveau mot de passe
							</label>
							<input
								type="password"
								id="confirmPassword"
								name="confirmPassword"
								value={passwordData.confirmPassword}
								onChange={handlePasswordChange}
								className="form-input"
								placeholder="••••••••"
								required
							/>
						</div>
					</div>

					<div className="dashboard-profile__actions">
						<button
							type="submit"
							className="btn btn-accent btn-large"
							disabled={loading}
						>
							{loading ? "Modification..." : "Modifier le mot de passe"}
						</button>
					</div>
				</form>
			)}

			{/* Account Info */}
			<div className="dashboard-profile__account-info">
				<div className="dashboard-profile__account-item">
					<span className="dashboard-profile__account-label">
						Type de compte
					</span>
					<span className="dashboard-profile__account-value">
						{user?.userType === "professionnel"
							? "Professionnel"
							: "Particulier"}
					</span>
				</div>
				<div className="dashboard-profile__account-item">
					<span className="dashboard-profile__account-label">
						Membre depuis
					</span>
					<span className="dashboard-profile__account-value">
						{user?.createdAt
							? new Date(user.createdAt).toLocaleDateString("fr-FR", {
									month: "long",
									year: "numeric",
								})
							: "N/A"}
					</span>
				</div>
			</div>
		</div>
	);
};

export default DashboardProfile;
