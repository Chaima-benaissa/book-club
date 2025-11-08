import React, { useState } from "react";
import NavbarAdmin from "./components/NavbarAdmin";
import UsersManagement from "./components/UsersManagement";
import BooksManagement from "./components/BooksManagement";
import "./styles/NavbarAdmin.css";
import "./styles/UsersManagement.css";
import "./styles/BooksManagement.css";

export default function App() {
  const [activeSection, setActiveSection] = useState("users");

  return (
    <div>
      <NavbarAdmin setActiveSection={setActiveSection} />
      <div className="content">
        {activeSection === "users" && <UsersManagement />}
        {activeSection === "books" && <BooksManagement />}
      </div>
    </div>
  );
}

