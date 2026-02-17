import React, { useState, useEffect } from 'react';

const UserForm = ({ onSubmit, userToEdit, onCancel }) => {
  const [user, setUser] = useState({
    username: '',
    email: '',
    role: 'customer', // example role
  });

  useEffect(() => {
    if (userToEdit) {
      setUser(userToEdit);
    }
  }, [userToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(user);
    setUser({ username: '', email: '', role: 'customer' });
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px', marginBottom: '40px' }}>
      <div>

        <label>Username</label><br />
        <input
          type="text"
          name="username"
          value={user.username}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '8px', marginBottom: '20px' }}
        />
      </div>
      <div>
        <label>Email</label><br />
        <input
          type="email"
          name="email"
          value={user.email}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />
      </div>
      <div>
        <label>Role</label><br />
        <select name="role" value={user.role} onChange={handleChange} style={{ width: '100%', padding: '8px', marginBottom: '10px' }}>
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
          <option value="staff">Staff</option>
        </select>
      </div>
      <button type="submit" style={{ backgroundColor: '#483D8B', color: 'white', padding: '10px 15px', border: 'none', borderRadius: '5px' }}>
        {userToEdit ? 'Update User' : 'Add User'}
      </button>
      {userToEdit && (
        <button type="button" onClick={onCancel} style={{ marginLeft: '10px', padding: '10px 15px' }}>
          Cancel
        </button>
      )}
    </form>
  );
};

export default UserForm;
