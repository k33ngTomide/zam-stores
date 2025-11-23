// frontend/src/pages/_app.js
import { AuthProvider } from '../context/AuthContext'; // FIX: Removed extra /src
import { CartProvider } from '../context/CartContext';
import '../styles/globals.css'; 

function MyApp({ Component, pageProps }) {
  return (
    <CartProvider>
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    </CartProvider>
  );
}

export default MyApp;