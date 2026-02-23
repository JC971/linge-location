import {
	createContext,
	useContext,
	useState,
	useEffect,
	useCallback,
} from "react";
import { authService } from "../services/api";

const AuthContext = createContext(null);

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
};

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	// Vérifier si l'utilisateur est connecté au chargement
	useEffect(() => {
		const checkAuth = async () => {
			const token = localStorage.getItem("token");
			if (token) {
				try {
					const userData = await authService.getProfile();
					setUser(userData);
				} catch (err) {
					// Token invalide ou expiré
					localStorage.removeItem("token");
					setUser(null);
				}
			}
			setLoading(false);
		};

		checkAuth();
	}, []);

	const login = useCallback(async (email, password) => {
		setError(null);
		try {
			const response = await authService.login(email, password);
			localStorage.setItem("token", response.token);
			setUser(response.user);
			return response;
		} catch (err) {
			setError(err.message);
			throw err;
		}
	}, []);

	const register = useCallback(async (userData) => {
		setError(null);
		try {
			const response = await authService.register(userData);
			localStorage.setItem("token", response.token);
			setUser(response.user);
			return response;
		} catch (err) {
			setError(err.message);
			throw err;
		}
	}, []);

	const logout = useCallback(() => {
		localStorage.removeItem("token");
		setUser(null);
	}, []);

	const updateProfile = useCallback(async (profileData) => {
		try {
			const response = await authService.updateProfile(profileData);
			setUser(response.user);
			return response;
		} catch (err) {
			setError(err.message);
			throw err;
		}
	}, []);

	const value = {
		user,
		loading,
		error,
		isAuthenticated: !!user,
		login,
		register,
		logout,
		updateProfile,
		clearError: () => setError(null),
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
