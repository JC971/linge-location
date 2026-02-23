import { Routes, Route } from 'react-router-dom';

// Layout Components
import Header from './components/Header';
import Footer from './components/Footer';
import DashboardLayout from './pages/DashboardLayout';

// Public Pages
import HomePage from './pages/HomePage';
import PacksPage from './pages/PacksPage';
import PackDetailPage from './pages/PackDetailPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Dashboard Pages
import DashboardHome from './pages/DashboardHome';
import DashboardOrders from './pages/DashboardOrders';
import DashboardProfile from './pages/DashboardProfile';

// Styles
import './styles/global.css';

// Layout avec Header et Footer
const MainLayout = ({ children }) => {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
};

// Layout sans Footer (pour les pages auth)
const AuthLayout = ({ children }) => {
  return (
    <>
      {children}
    </>
  );
};

function App() {
  return (
    <div className="app">
      <Routes>
        {/* Pages publiques avec Header et Footer */}
        <Route path="/" element={
          <MainLayout>
            <HomePage />
          </MainLayout>
        } />
        
        <Route path="/packs/:categorySlug" element={
          <MainLayout>
            <PacksPage />
          </MainLayout>
        } />
        
        <Route path="/pack/:slug" element={
          <MainLayout>
            <PackDetailPage />
          </MainLayout>
        } />
        
        <Route path="/cart" element={
          <MainLayout>
            <CartPage />
          </MainLayout>
        } />

        {/* Pages d'authentification sans Header/Footer */}
        <Route path="/login" element={
          <AuthLayout>
            <LoginPage />
          </AuthLayout>
        } />
        
        <Route path="/register" element={
          <AuthLayout>
            <RegisterPage />
          </AuthLayout>
        } />

        {/* Dashboard (protégé) avec Header */}
        <Route path="/dashboard" element={
          <>
            <Header />
            <DashboardLayout />
          </>
        }>
          <Route index element={<DashboardHome />} />
          <Route path="orders" element={<DashboardOrders />} />
          <Route path="orders/:orderNumber" element={<DashboardOrderDetail />} />
          <Route path="profile" element={<DashboardProfile />} />
          <Route path="new-order" element={<NewOrderPage />} />
        </Route>

        {/* Page 404 */}
        <Route path="*" element={
          <MainLayout>
            <NotFoundPage />
          </MainLayout>
        } />
      </Routes>
    </div>
  );
}

// Page 404
const NotFoundPage = () => {
  return (
    <div style={{ 
      minHeight: '60vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '120px 20px 80px',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '6rem', margin: 0, color: 'var(--color-gray-light)' }}>404</h1>
      <h2 style={{ marginBottom: '1rem' }}>Page non trouvée</h2>
      <p style={{ color: 'var(--color-gray)', marginBottom: '2rem' }}>
        La page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <a href="/" className="btn btn-primary">
        Retour à l'accueil
      </a>
    </div>
  );
};

// Page détail commande (placeholder)
const DashboardOrderDetail = () => {
  return (
    <div>
      <h1>Détail de la commande</h1>
      <p>Page en construction...</p>
    </div>
  );
};

// Page nouvelle commande (placeholder)
const NewOrderPage = () => {
  return (
    <div>
      <h1>Nouvelle commande</h1>
      <p>Utilisez le panier pour passer une commande.</p>
      <a href="/packs/linge-de-lit" className="btn btn-primary">
        Voir les packs
      </a>
    </div>
  );
};

export default App;
