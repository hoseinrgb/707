import { RouterProvider, useRouter, Link } from './lib/router';
import { StoreProvider } from './context/StoreContext';
import Header from './components/Header';
import FooterStrip from './components/FooterStrip';
import CartDrawer from './components/CartDrawer';
import SearchOverlay from './components/SearchOverlay';
import QuickView from './components/QuickView';
import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Contact from './pages/Contact';
import Wishlist from './pages/Wishlist';
import Account from './pages/Account';

const ROUTES = {
  '/': Home,
  '/shop': Shop,
  '/about': About,
  '/contact': Contact,
  '/wishlist': Wishlist,
  '/account': Account,
};

function NotFound() {
  return (
    <section className="page page--center">
      <p className="section-label" dir="ltr">ERROR 404</p>
      <h1 className="page__title">این صفحه پیدا نشد.</h1>
      <Link to="/" className="btn">بازگشت به صفحه اصلی</Link>
    </section>
  );
}

function Routes() {
  const { pathname } = useRouter();
  const Page = ROUTES[pathname] ?? NotFound;
  return (
    <main id="top">
      <Page />
    </main>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <RouterProvider>
        <Header />
        <Routes />
        <FooterStrip />
        <CartDrawer />
        <SearchOverlay />
        <QuickView />
      </RouterProvider>
    </StoreProvider>
  );
}
