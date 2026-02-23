import {
	createContext,
	useContext,
	useState,
	useCallback,
	useMemo,
} from "react";

const CartContext = createContext(null);

export const useCart = () => {
	const context = useContext(CartContext);
	if (!context) {
		throw new Error("useCart must be used within a CartProvider");
	}
	return context;
};

export const CartProvider = ({ children }) => {
	const [items, setItems] = useState([]);
	const [dates, setDates] = useState({ startDate: null, endDate: null });

	// Ajouter un article au panier
	const addItem = useCallback((pack, quantity = 1, options = {}) => {
		setItems((current) => {
			// Vérifier si le même pack avec les mêmes options existe déjà
			const existingIndex = current.findIndex(
				(item) =>
					item.packId === pack.id &&
					item.color === options.color &&
					item.size === options.size,
			);

			if (existingIndex > -1) {
				// Mettre à jour la quantité
				const updated = [...current];
				updated[existingIndex] = {
					...updated[existingIndex],
					quantity: updated[existingIndex].quantity + quantity,
				};
				return updated;
			}

			// Ajouter un nouvel article
			return [
				...current,
				{
					packId: pack.id,
					pack,
					quantity,
					color: options.color || null,
					size: options.size || null,
				},
			];
		});
	}, []);

	// Mettre à jour la quantité
	const updateQuantity = useCallback((packId, quantity, options = {}) => {
		if (quantity <= 0) {
			removeItem(packId, options);
			return;
		}

		setItems((current) =>
			current.map((item) => {
				if (
					item.packId === packId &&
					item.color === options.color &&
					item.size === options.size
				) {
					return { ...item, quantity };
				}
				return item;
			}),
		);
	}, []);

	// Supprimer un article
	const removeItem = useCallback((packId, options = {}) => {
		setItems((current) =>
			current.filter(
				(item) =>
					!(
						item.packId === packId &&
						item.color === options.color &&
						item.size === options.size
					),
			),
		);
	}, []);

	// Vider le panier
	const clearCart = useCallback(() => {
		setItems([]);
		setDates({ startDate: null, endDate: null });
	}, []);

	// Définir les dates de location
	const setRentalDates = useCallback((startDate, endDate) => {
		setDates({ startDate, endDate });
	}, []);

	// Calculer le nombre de jours
	const rentalDays = useMemo(() => {
		if (!dates.startDate || !dates.endDate) return 0;
		const start = new Date(dates.startDate);
		const end = new Date(dates.endDate);
		return Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
	}, [dates]);

	// Calculer le prix d'un item selon la durée
	const calculateItemPrice = useCallback(
		(item) => {
			const pack = item.pack;
			const days = rentalDays;

			if (days === 0) return pack.pricePerDay;

			if (days >= 30 && pack.pricePerMonth) {
				const months = Math.floor(days / 30);
				const remainingDays = days % 30;
				return (
					(months * pack.pricePerMonth + remainingDays * pack.pricePerDay) /
					days
				);
			} else if (days >= 7 && pack.pricePerWeek) {
				const weeks = Math.floor(days / 7);
				const remainingDays = days % 7;
				return (
					(weeks * pack.pricePerWeek + remainingDays * pack.pricePerDay) / days
				);
			}

			return pack.pricePerDay;
		},
		[rentalDays],
	);

	// Calculer le sous-total
	const subtotal = useMemo(() => {
		return items.reduce((total, item) => {
			const unitPrice = calculateItemPrice(item);
			return total + unitPrice * item.quantity * (rentalDays || 1);
		}, 0);
	}, [items, calculateItemPrice, rentalDays]);

	// Nombre total d'articles
	const itemCount = useMemo(() => {
		return items.reduce((count, item) => count + item.quantity, 0);
	}, [items]);

	// Frais de livraison (gratuit au-dessus de 100€)
	const deliveryFee = useMemo(() => {
		return subtotal >= 100 ? 0 : 15;
	}, [subtotal]);

	// Total
	const total = useMemo(() => {
		return subtotal + deliveryFee;
	}, [subtotal, deliveryFee]);

	const value = {
		items,
		dates,
		rentalDays,
		itemCount,
		subtotal,
		deliveryFee,
		total,
		addItem,
		updateQuantity,
		removeItem,
		clearCart,
		setRentalDates,
		calculateItemPrice,
		isEmpty: items.length === 0,
	};

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
