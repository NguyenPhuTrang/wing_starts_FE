
import Footer from './layout/Footer';
import Navbar from './layout/Navbar';
import AppRoutes from './routes';
import CartSidebar from './ui/CartSidebar';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <AppRoutes />
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
}

export default App;
