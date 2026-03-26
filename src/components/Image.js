import React from 'react';
import product from '../product';

const Image = () => {
  return (
    <img 
      src={product.imageUrl} 
      alt={product.name} 
      className="img-fluid rounded" // 'img-fluid' makes the image responsive to container width
    />
  );
};

export default Image;