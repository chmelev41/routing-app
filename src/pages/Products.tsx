import React from 'react';
import { Link } from 'react-router-dom';
const Products: React.FC = () => {
  const items = [{ id: '1', name: 'Ноутбук' }, { id: '2', name: 'Смартфон' }];
  return (<div><h1>Продукты</h1><ul>{items.map(i => <li key={i.id}><Link to={/products/}>{i.name}</Link></li>)}</ul></div>);
};
export default Products;
