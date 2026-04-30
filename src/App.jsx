import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Sobre from "./components/Sobre";
import Menu from "./components/Menu";
import Contato from "./components/Contato";
import Depoimentos from "./components/Depoimentos";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";
import "./App.css";

function App() {
  const [authModal, setAuthModal] = useState(null);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => { setUser(userData); setAuthModal(null); };
  const handleLogout = () => setUser(null);

  return (
    <div className="app">
      <Navbar user={user} onLoginClick={() => setAuthModal("login")} onCadastroClick={() => setAuthModal("cadastro")} onLogout={handleLogout} />
      <main id="main-content"><Hero /><Sobre /><Menu /><Depoimentos /><Contato /></main>
      <Footer />
      {authModal && <AuthModal tipo={authModal} onClose={() => setAuthModal(null)} onLogin={handleLogin} onSwitchTipo={(t) => setAuthModal(t)} />}
    </div>
  );
}
export default App;
