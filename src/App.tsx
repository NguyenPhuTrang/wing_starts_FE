import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartSidebar from './components/ui/CartSidebar';
import HomePage from './components/pages/HomePage';
import LoginPage from './components/pages/LoginPage';
import ProductDetailPage from './components/pages/ProductDetailPage';


function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
}

export default App;