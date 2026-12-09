import React, { useEffect, useState, useRef } from 'react';
import AOS from 'aos';
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import "aos/dist/aos.css";
import './index.css';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Contact from './pages/Contact';
import DemoProduct from './pages/DemoProduct';
import Login from './pages/Login';
import CreateAccount from './pages/CreateAccount';
import ForgotPassword from './pages/ForgotPassword';
import ReEnterPassword from './pages/ReEnterPassword';
import Profile from './pages/Profile';
import VerifyPhone from './pages/VerifyPhone';
import LocationScreen from './pages/LocationScreen';
import QuizStartScreen from './pages/QuizStartScreen';
import PersonalityQuizPage from './pages/PersonalityQuizPage';
import Reactivate from './pages/Reactivate';
import AdminDashboard from './pages/AdminDashboard';
import FAQPage from './pages/FAQPage';
import HowItWorks from './pages/HowItWorks';
import Legal from './pages/Legal';

import AllDates from './components/Dashboard/DashboardPages/AllDates';
import EventsPage from './pages/EventsPage';
import EventProfile from './pages/EventProfile';
import Checkout from './pages/Checkout';
import ClaimSpot from './pages/ClaimSpot';
import MyWaitlist from './pages/MyWaitlist';
import NewsletterSignup from './pages/NewsletterSignup';
import VerifyEventOTP from './pages/VerifyEventOTP';
import EventRegistration from './pages/EventRegistration';
import AdminLogin from './pages/AdminLogin';
import OutfitDescription from './pages/OutfitDescription';
import CheckIn from './pages/CheckIn';
import EventLobby from './pages/EventLobby';
import EventNight from './pages/EventNight';
import VerifyLoginOTP from './pages/VerifyLoginOTP';

import RoundSchedule from './components/Dashboard/DashboardPages/RoundSchedule';
import MySparks from './components/Dashboard/DashboardPages/MySparks';
import Messages from './components/Dashboard/DashboardPages/Messages';
import EventSelections from './components/Dashboard/DashboardPages/EventSelections';
import DashMyProfile from './components/Dashboard/DashboardPages/DashMyProfile';
import DashSettings from './components/Dashboard/DashboardPages/DashSettings';
import DashChangePassword from './components/Dashboard/DashboardPages/DashChangePassword';
import DashDeleteAccount from './components/Dashboard/DashboardPages/DashDeleteAccount';
import DashDeactivateAccount from './components/Dashboard/DashboardPages/DashDeactivateAccount';
import DashPaymentHistory from './components/Dashboard/DashboardPages/DashPaymentHistory';
// ===== Firebase, etc. =====
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { ProfileProvider } from './contexts/ProfileContext';
import usePageTitle from './utils/usePageTitle';
import ScrollToTop from './components/ScrollToTop';
import Dashboard from './pages/Dashboard';
import NavBar from './components/Navbar/NavBar';
import FinalQuizPage from './pages/finalQuizPage';
import PreferencePage from './pages/preferencePage';
import { db } from './firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

const stripePromise = loadStripe("pk_live_51REM95LgZqiosvkbaTHHl20wxFjRNEVJ1xs3T3htfGH3AmUekBLp1PyyjHhdSxEiMqOCjjmxSqH8PMohpHVUBZln003ObBv1Eh");

// Preload function
const preloadImages = () => {
  const images = [
    require('./images/atlanta.jpeg').default,
    require('./images/chicago.jpeg').default,
    require('./images/dallas.jpg').default,
    require('./images/houston.jpeg').default,
    require('./images/la.jpeg').default,
    require('./images/louisville.jpg').default,
    require('./images/miami.jpeg').default,
    require('./images/nyc.jpeg').default,
    require('./images/sacremento.jpg').default,
    require('./images/seattle.jpeg').default,
    require('./images/sf.jpeg').default,
    require('./images/washington.jpeg').default
  ];
  images.forEach(src => {
    const img = new Image();
    img.src = src;
    img.onload = () => console.log(`Preloaded: ${src}`);
  });
};

// ============================================================
// PrivateRoute – Now allows guests with a guestUid
// ============================================================
const PrivateRoute = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const auth = getAuth();
  const location = useLocation();

  // 1. Check the URL first and DECODE it
  const pathParts = location.pathname.split('/');
  let urlPhone = null;
  let urlToken = null;
  
  if (pathParts[1] === 'dashboard' && pathParts[2]) {
    const decoded = decodeURIComponent(pathParts[2]).replace(/\s+/g, '+');
    if (decoded.startsWith('+') || /^\d+$/.test(decoded)) {
      urlPhone = decoded;
    } else {
      urlToken = decoded; 
    }
  }

  // 2. Priority: Phone -> local storage -> Auth user
  const guestUid = urlPhone || location.state?.guestUid || localStorage.getItem('guestUid') || auth.currentUser?.phoneNumber;

  //  30-Day Session Expiry Check
  useEffect(() => {
    const checkSessionExpiry = () => {
      const lastLogin = localStorage.getItem('lastLoginTimestamp');
      // 30 days in milliseconds = 2592000000
      if (lastLogin && Date.now() - Number(lastLogin) > 2592000000) {
        signOut(auth);
        localStorage.removeItem('lastLoginTimestamp');
        localStorage.removeItem('guestUid');
        // The existing logic will see they are logged out and redirect to /login
      }
    };
    checkSessionExpiry();
  }, [auth]);

  // All Hooks MUST be called before any early returns!
  useEffect(() => {
    if (urlPhone) {
      localStorage.setItem('guestUid', urlPhone);
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, [auth, urlPhone]);

  // Now it is safe to have early returns
  if (authLoading) return <div className="p-4 text-center">Loading...</div>;

  if (!user && !guestUid && !urlToken) {
    return <Navigate to="/login" />;
  }

  return children;
};

function App() {
  useEffect(() => {
    preloadImages();
  }, []);
  return (
    <ProfileProvider>
      <Router>
        <AppContent />
      </Router>
    </ProfileProvider>
  );
}
function AppContent() {
  usePageTitle();
  const location = useLocation();
  const isFirstLoad = useRef(true);

  //  Track PageView on route changes (Skipping the first load to prevent duplicates)
  useEffect(() => {
    if (isFirstLoad.current) {
      // Skip the very first render because index.html already fired PageView
      isFirstLoad.current = false;
      return;
    }

    if (typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
  }, [location]);

  return (
    <ScrollToTop>
      <Routes>
        {/* ===== PUBLIC ROUTES (No login required) ===== */}
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/get-demo" element={<DemoProduct />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reenter-password" element={<ReEnterPassword />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/verify-phone" element={<VerifyPhone />} />
        <Route path="/locations" element={<LocationScreen />} />
        <Route path="/quiz-start" element={<QuizStartScreen />} />
        <Route path="/personalityquizpage/:step" element={<PersonalityQuizPage />} />
        <Route path="/reactivate" element={<Reactivate />} />
        <Route path="/admin-dashboard/*" element={<AdminDashboard />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/privacy-policy" element={<Legal />} />
        <Route path="/cookie-policy" element={<Legal />} />
        <Route path="/terms-of-service" element={<Legal />} />
        <Route path="/all-dates" element={<AllDates />} />

        
        <Route path="/events" element={<EventsPage />} />
        <Route path="/event-profile" element={<EventProfile />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/claim-spot" element={<ClaimSpot />} />
        <Route path="/my-waitlist" element={<MyWaitlist />} />
        <Route path="/newsletter-signup" element={<NewsletterSignup />} />
        <Route path="/verify-event-otp" element={<VerifyEventOTP />} />
        <Route path="/register/:slug" element={<EventRegistration />} />
        <Route path="/event-registration" element={<Navigate to="/events" replace />} />
        <Route path="/admin-login" element={<Navigate to="/login" replace />} />
        
        <Route path="/outfit/:eventId/:attendeeId" element={<OutfitDescription />} />
        <Route path="/checkin/:eventId/:attendeeId" element={<CheckIn />} />
        <Route path="/event/:eventId/lobby/:attendeeId" element={<EventLobby />} />
        <Route path="/event/:eventId/night/:attendeeId" element={<EventNight />} />
        <Route path="/event/:eventId/selections/:attendeeId" element={<EventSelections />} />
        <Route path="/verify-login-otp" element={<VerifyLoginOTP />} />
          <Route path="/dashboard/*" element={
          <PrivateRoute>
            <Elements stripe={stripePromise}>
              <Dashboard />
            </Elements>
          </PrivateRoute>
        } />
      </Routes>
    </ScrollToTop>
  );
}

export default App;