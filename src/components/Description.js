import React from 'react';
import product from '../product';

const Description = () => {
  return <p className="text-muted">{product.description}</p>; // Uses Bootstrap 'muted' class for grayed-out text
};

export default Description;