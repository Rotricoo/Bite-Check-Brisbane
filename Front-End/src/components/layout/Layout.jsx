import { isDemo } from "../../demoMode.js";
import Header from "../header/Header";
import Footer from "../footer/Footer";

function Layout({ children }) {
  return (
    <>
      <Header />
      <main>
        {isDemo && <p className="layout__demo-notice">Portfolio demo · Fictional venues and reviews</p>}
        {children}
      </main>
      <Footer />
    </>
  );
}

export default Layout;
