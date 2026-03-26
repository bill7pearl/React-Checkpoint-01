import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Loads Bootstrap styles globally
import { Card, Container, Row, Col } from 'react-bootstrap'; // Layout components
import product from './product';
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import Image from './components/Image';

const firstName = "Billel"; // Change this to an empty string "" to test the "Hello, there!" logic

const App = () => {
  return (
    <Container className="py-5 d-flex flex-column align-items-center">
      {/* Product Card Container */}
      <Card style={{ width: '22rem', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        <div className="p-3">
          <Image />
        </div>
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      {/* Conditional Rendering Section */}
      <div className="mt-5 text-center">
        <h3>{firstName ? `Hello, ${firstName}!` : "Hello, there!"}</h3>
        {firstName && (
          <img 
            src="https://cdn-icons-png.flaticon.com/512/9436/9436093.png" 
            alt="Greeting Icon" 
            style={{ width: '60px', marginTop: '15px' }} 
          />
        )}
      </div>
    </Container>
  );
};

export default App;