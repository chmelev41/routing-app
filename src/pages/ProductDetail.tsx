import React from 'react';
import { useParams, Link } from 'react-router-dom';
interface Params { id: string; }
const ProductDetail: React.FC = () => {
  const { id } = useParams<Params>();
  return (<div><h1>Детали продукта</h1><p>ID продукта: <strong>{id}</strong></p><Link to="/products">Назад</Link></div>);
};
export default ProductDetail;
