import React from 'react';
import product from '../product'; // Importing the data object from the parent directory

const Name = () => {
  return <h2 className="fw-bold">{product.name}</h2>; // Returns an H2 tag with the name property
};

export default Name;