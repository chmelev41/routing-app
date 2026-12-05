import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../AuthContext';
const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  return (<nav style={{ padding: '10px', background: '#eee' }}>
    <NavLink to="/" style={{ marginRight: '10px' }}>Главная</NavLink>
    <NavLink to="/products" style={{ marginRight: '10px' }}>Продукты</NavLink>
    <NavLink to="/profile" style={{ marginRight: '10px' }}>Профиль</NavLink>
    {user ? <button onClick={logout}>Выйти ({user.name})</button> : <NavLink to="/login">Вход</NavLink>}
  </nav>);
};
export default Navbar;
