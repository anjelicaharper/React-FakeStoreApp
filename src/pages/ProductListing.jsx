import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, Button, Row, Col, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function ProductListing() {
  const [products, setProducts] = useState([]);       // store product data
  const [loading, setLoading] = useState(true);       // loading state
  const [error, setError] = useState(null);           // error state

  useEffect(() => {
    console.log("Fetching products...");
    axios.get('https://fakestoreapi.com/products')
      .then(response => {
        console.log("Products fetched:", response.data);
        setProducts(response.data);
        setLoading(false);
      })
      .catch(() => {
        console.error("Error fetching products");
        setError('Failed to fetch products');
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center mt-4"><Spinner animation="border" /></div>;
  if (error) return <Alert variant="danger" className="mt-4">{error}</Alert>;

  return (
    <div className="container mt-4">
      <h1>Product Listing</h1>
      <Row>
        {products.map(product => (
          <Col key={product.id} sm={12} md={6} lg={4} className="mb-4">
            <Card>
              <Card.Img variant="top" src={product.image} style={{ height: '300px', objectFit: 'contain' }} />
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text>${product.price}</Card.Text>
                <Link to={`/products/${product.id}`}>
                  <Button variant="primary">View Details</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default ProductListing;