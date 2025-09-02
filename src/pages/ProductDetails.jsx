import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, Button, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function ProductDetails() {
  const { id } = useParams();           // get product ID from URL
  const navigate = useNavigate();        // for redirecting after delete
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch single product
  useEffect(() => {
    console.log("Fetching details for peroduct ID: ${id}",);
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(response => {
        console.log("Product details fetched:", response.data);
        setProduct(response.data);
        setLoading(false);
      })
      .catch(() => {
        console.error("Error fetching product details", error);
        setError('Failed to fetch product details');
        setLoading(false);
      });
  }, [id]);

  // Handle product deletion
  const handleDelete = () => {
    console.log("Delete button clicked for product ID: ${id}", id);
    if (window.confirm('Are you sure you want to delete this product?')) {
      axios.delete(`https://fakestoreapi.com/products/${id}`)
        .then(() => {
            console.log("Product deleted successfully");
          alert('Product deleted successfully!');
          navigate('/products');   // redirect back to listing
        })
        .catch(() => {
            console.error("Failed to delete product", error);
          alert('Failed to delete product');
        });
    }
  };

  if (loading) return <div className="text-center mt-4"><Spinner animation="border" /></div>;
  if (error) return <Alert variant="danger" className="mt-4">{error}</Alert>;
  if (!product) return null;

  return (
    <div className="container mt-4">
      <Card>
        <Card.Img variant="top" src={product.image} style={{ height: '400px', objectFit: 'contain' }} />
        <Card.Body>
  <Card.Title>{product.title}</Card.Title>
  <Card.Text><strong>Category:</strong> {product.category}</Card.Text>
  <Card.Text>{product.description}</Card.Text>
  <Card.Text><strong>Price:</strong> ${product.price}</Card.Text>

  <div className="d-flex gap-2">
    <Button variant="danger" onClick={handleDelete}>Delete Product</Button>
    <Link to={`/products/${product.id}/edit`}>
      <Button variant="warning">Edit Product</Button>
    </Link>
  </div>
</Card.Body>
      </Card>
    </div>
  );
}

export default ProductDetails;