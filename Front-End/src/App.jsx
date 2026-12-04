import { isDemo } from "./demoMode.js";
import { Routes, Route, Navigate } from "react-router-dom";
import AboutUs from "./pages/aboutUs/AboutUs";
import AllReviews from "./pages/allReviews/AllReviews";
import TrendingSpots from "./pages/trendingSpots/TrendingSpots";
import StudentPicks from "./pages/studentPicks/StudentPicks";
import Contact from "./pages/contact/Contact";
import Layout from "./components/layout/Layout";
import Homepage from "./pages/homepage/Homepage";
import ReviewDetails from "./pages/reviewDetails/ReviewDetails";
import AdminLogin from "./pages/Admin/AdminLogin.jsx";
import LegalPage from "./pages/legal/LegalPage.jsx";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/all-reviews" element={<AllReviews />} />
        <Route path="/reviews/:slug" element={<ReviewDetails />} />
        <Route path="/trending-spots" element={<TrendingSpots />} />
        <Route path="/student-picks" element={<StudentPicks />} />
        {!isDemo && <Route path="/contact" element={<Contact />} />}
        {!isDemo && <Route path="/admin" element={<AdminLogin />} />}
        <Route path="/privacy-policy" element={<LegalPage page="privacy" />} />
        <Route path="/terms-of-use" element={<LegalPage page="terms" />} />
        <Route path="/accessibility" element={<LegalPage page="accessibility" />} />
        {isDemo && <Route path="*" element={<Navigate to="/" replace />} />}
      </Routes>
    </Layout>
  );
}

export default App;
