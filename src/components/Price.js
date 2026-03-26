import React from 'react';
import product from '../product';

const Price = () => {
  return <h4 className="text-success">${product.price}</h4>; // Displays price with a dollar sign and green text
};

export default Price;