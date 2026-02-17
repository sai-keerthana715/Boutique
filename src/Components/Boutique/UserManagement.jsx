import React, { useState } from 'react';
import UserForm from './UserForm';

const UserManagement = () => {
  const [users, setUsers] = useState([
    { id: 1, username: 'alice', email: 'alice@example.com', role: 'customer' },
    { id: 2, username: 'bob', email: 'bob@example.com', role: 'admin' },
  ]);
  const [editingUser, setEditingUser] = useState(null);

  // Add or Update user
  const handleUserSubmit = (user) => {
    if (editingUser) {
      // update
      setUsers(users.map(u => (u.id === editingUser.id ? { ...user, id: u.id } : u)));
      setEditingUser(null);
    } else {
      // add
      const newUser = { ...user, id: Date.now() };
      setUsers([...users, newUser]);
    }
  };

  // Edit user
  const handleEdit = (user) => {
    setEditingUser(user);
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingUser(null);
  };

  // Delete user
  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>User Management</h2>

      <UserForm onSubmit={handleUserSubmit} userToEdit={editingUser} onCancel={handleCancel} />

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #ccc' }}>
            <th style={{ textAlign: 'left', padding: '8px' }}>Username</th>
            <th style={{ textAlign: 'left', padding: '8px' }}>Email</th>
            <th style={{ textAlign: 'left', padding: '8px' }}>Role</th>
            <th style={{ textAlign: 'left', padding: '8px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '8px' }}>{user.username}</td>
              <td style={{ padding: '8px' }}>{user.email}</td>
              <td style={{ padding: '8px' }}>{user.role}</td>
              <td style={{ padding: '8px' }}>
                <button onClick={() => handleEdit(user)} style={{ marginRight: '10px' }}>
                  Edit
                </button>
                <button onClick={() => handleDelete(user.id)} style={{ color: 'red' }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan="4" style={{ padding: '8px', textAlign: 'center' }}>No users found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserManagement;
