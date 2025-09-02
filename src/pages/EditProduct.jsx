import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Form, Button, Container, Spinner, Alert } from 'react-bootstrap';

function EditProduct() {
  const { id } = useParams();          // get product ID from URL
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Fetch existing product
  useEffect(() => {
    console.log("Fetching product data for edit, ID: ${id}", id);
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(response => {
        console.log("Product data fetched for edit:", response.data);
        const product = response.data;
        setTitle(product.title);
        setPrice(product.price);
        setDescription(product.description);
        setCategory(product.category);
        setLoading(false);
      })
      .catch(() => {
            console.error("Failed to load product data for edit");
        setErrorMessage('Failed to load product.');
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedProduct = {
      title,
      price: parseFloat(price),
      description,
      category
    };

    axios.put(`https://fakestoreapi.com/products/${id}`, updatedProduct)
      .then(() => {
        setSuccessMessage('Product updated successfully!');
        setErrorMessage('');
      })
      .catch(() => {
        setErrorMessage('Failed to update product.');
        setSuccessMessage('');
      });
  };

  if (loading) return <div className="text-center mt-4"><Spinner animation="border" /></div>;

  return (
    <Container className="mt-4">
      <h1>Edit Product</h1>

      {successMessage && <Alert variant="success">{successMessage}</Alert>}
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formTitle">
          <Form.Label>Product Title</Form.Label>
          <Form.Control
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPrice">
          <Form.Label>Price</Form.Label>
          <Form.Control
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formDescription">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formCategory">
          <Form.Label>Category</Form.Label>
          <Form.Control
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Update Product
        </Button>
      </Form>
    </Container>
  );
}

export default EditProduct;