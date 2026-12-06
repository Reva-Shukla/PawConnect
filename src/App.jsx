import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/navbar';
import Footer from './components/footer';
import WelcomeAuthModal from './components/WelcomeAuthModal';
import ScrollToTop from './components/ScrollToTop';
import CookieBanner from './components/CookieBanner'; // Cookie Consent Banner
import { FavoritesProvider } from './context/FavoritesContext';

import Home from './pages/Home';

const ContactUs = lazy(() => import('./pages/adoption/ContactUs'));
const HelpCenter = lazy(() => import('./pages/adoption/HelpCenter'));

const Gallery = lazy(() => import('./pages/community/Gallery'));
const Reviews = lazy(() => import('./pages/community/Reviews'));
const Supplies = lazy(() => import('./pages/community/Supplies'));
const Donations = lazy(() => import('./pages/community/Donations'));

const PetHome = lazy(() => import('./pages/pets/PetHome'));
const PetList = lazy(() => import('./pages/pets/PetList'));
const PetDetails = lazy(() => import('./pages/pets/PetDetails'));

const AdoptionForm = lazy(() => import('./pages/adoption/AdoptionForm'));
const Login = lazy(() => import('./pages/adoption/Login'));
const Register = lazy(() => import('./pages/adoption/Register'));
const Dashboard = lazy(() => import('./pages/adoption/Dashboard'));

const ShelterDashboard = lazy(() => import('./pages/shelter/ShelterDashboard'));
const ShelterList = lazy(() => import('./pages/shelter/ShelterList'));
const Foster = lazy(() => import('./pages/shelter/Foster'));
const RescueRequest = lazy(() => import('./pages/shelter/RescueRequest'));

const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy')); // Privacy Policy Page
const TermsOfService = lazy(() => import('./pages/TermsOfService')); // Terms of Service Page
const NotFound = lazy(() => import('./pages/NotFound')); // 404 Page

function RouteFallback() {
  return (
    <div className="paw-route-fallback" role="status" aria-live="polite">
      Loading page...
    </div>
  );
}

function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="paw-app-container">
          <Navbar />
          <WelcomeAuthModal />

          <main className="paw-main-content">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                {/* Home */}
                <Route path="/" element={<Home />} />

                {/* Pets */}
                <Route path="/pets" element={<PetHome />} />
                <Route path="/pet-list" element={<PetList />} />
                <Route path="/pets/:id" element={<PetDetails />} />

                {/* Adoption */}
                <Route path="/adoption" element={<AdoptionForm />} />
                <Route path="/adoption/login" element={<Login />} />
                <Route path="/adoption/register" element={<Register />} />
                <Route path="/adoption/dashboard" element={<Dashboard />} />

                {/* Shelters */}
                <Route
                  path="/shelters"
                  element={<ShelterDashboard />}
                />
                <Route path="/shelters/list" element={<ShelterList />} />
                <Route path="/shelters/foster" element={<Foster />} />
                <Route path="/shelters/rescue" element={<RescueRequest />} />

                {/* Rescue */}
                <Route path="/rescue" element={<RescueRequest />} />

                {/* Community */}
                <Route
                  path="/community"
                  element={
                    <Navigate to="/community/gallery" replace />
                  }
                />
                <Route
                  path="/community/gallery"
                  element={<Gallery />}
                />
                <Route
                  path="/community/reviews"
                  element={<Reviews />}
                />
                <Route
                  path="/community/supplies"
                  element={<Supplies />}
                />
                <Route
                  path="/community/donations"
                  element={<Donations />}
                />

                {/* Also support shorter community URLs */}
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/supplies" element={<Supplies />} />
                <Route path="/donations" element={<Donations />} />

                {/* Support Routes */}
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/help" element={<HelpCenter />} />

                {/* Legal / Policy Routes */}
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-of-service" element={<TermsOfService />} />

                {/* 404 Fallback */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />

          {/* Cookie Banner */}
          <CookieBanner />
        </div>
      </BrowserRouter>
    </FavoritesProvider>
  );
}

export default App;
