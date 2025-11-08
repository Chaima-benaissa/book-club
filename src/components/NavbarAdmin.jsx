import React from "react";
import "../styles/NavbarAdmin.css";

export default function NavbarAdmin({ setActiveSection }) {
  const handleLogout = () => {
    alert("Déconnexion réussie !");
    
  };

  return (
    <nav className="navbar-admin">
      <h1 className="navbar-title">📚Club Books-Admin</h1>

      <div className="navbar-buttons">
        <button onClick={() => setActiveSection("users")}>
          Gestion des Comptes
        </button>
        <button onClick={() => setActiveSection("books")}>
          Gestion des Livres
        </button>
        <button className="logout-btn" onClick={handleLogout}>
          Déconnexion
        </button>
      </div>
    </nav>
  );
}


