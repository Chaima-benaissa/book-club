import React, { useState } from "react";
import "../styles/UsersManagement.css";

export default function UsersManagement() {
  const [users, setUsers] = useState([
    { id: 1, name: "Zaineb", email: "zaineb.jerbi@isgb.ucar.tn", favorite: 5 },
    { id: 2, name: "chaima", email: "chaima.benaissa@isgb.ucar.tn", favorite: 2 },
  ]);

  const [newUser, setNewUser] = useState({ name: "", email: "", favorite: "" });
  const [showForm, setShowForm] = useState(false);

  // Supprimer un utilisateur
  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  // Ajouter un utilisateur
  const handleAddUser = (e) => {
    e.preventDefault();
    if (
      newUser.name.trim() === "" ||
      newUser.email.trim() === "" ||
      newUser.favorite === ""
    )
      return;

    const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;
    const newEntry = {
      id: newId,
      name: newUser.name,
      email: newUser.email,
      favorite: parseInt(newUser.favorite, 10),
    };

    setUsers([...users, newEntry]);
    setNewUser({ name: "", email: "", favorite: "" });
    setShowForm(false);
  };

  return (
    <div className="users-container full-page">
      <h2>👤Gestion des Comptes</h2>

      {/* Bouton pour afficher */}
      <button className="add-button" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Fermer" : "➕ Ajouter un compte"}
      </button>

      {/* Formulaire d'ajout */}
      {showForm && (
        <form className="add-form" onSubmit={handleAddUser}>
          <input
            type="text"
            placeholder="Nom"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
          />
          <input
            type="number"
            placeholder="Nombre de favoris"
            value={newUser.favorite}
            onChange={(e) => setNewUser({ ...newUser, favorite: e.target.value })}
          />
          <button type="submit">Ajouter</button>
        </form>
      )}

     {}
      <div className="table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Favoris</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.favorite}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(user.id)}>
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}



