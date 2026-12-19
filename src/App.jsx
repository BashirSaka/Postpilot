import { useEffect, useState } from "react";
import {
  Navbar,
  Hero,
  Section1,
  Section2,
  Section3,
  Section4,
  Section5,
  Section6,
  Section7,
  Footer,
  Login,
} from "./Components";
import "./App.css";

function isLoginRoute() {
  return (
    window.location.hash === "#/login" ||
    window.location.hash === "#login" ||
    window.location.pathname === "/login"
  );
}

function App() {
  const [showLogin, setShowLogin] = useState(isLoginRoute);

  useEffect(() => {
    function handleRouteChange() {
      const onLogin = isLoginRoute();
      setShowLogin(onLogin);
      if (onLogin) {
        window.scrollTo(0, 0);
      }
    }

    window.addEventListener("hashchange", handleRouteChange);
    window.addEventListener("popstate", handleRouteChange);
    return () => {
      window.removeEventListener("hashchange", handleRouteChange);
      window.removeEventListener("popstate", handleRouteChange);
    };
  }, []);

  function handleBackHome() {
    if (window.location.pathname === "/login") {
      window.history.pushState(null, "", "/");
    }
    window.location.hash = "";
    setShowLogin(false);
    window.scrollTo(0, 0);
  }

  if (showLogin) {
    return <Login onBackHome={handleBackHome} />;
  }

  return (
    <div>
      <Navbar />
      <Hero />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
      <Footer />
    </div>
  );
}

export default App;
