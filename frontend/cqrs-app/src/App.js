import React, { useState, useEffect } from 'react';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './App.css';

const API_URL = 'https://localhost:7000/api/products';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (product) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });
      if (!response.ok) throw new Error('Failed to create product');
      await fetchProducts();
    } catch (err) {
      setError(err.message);
      console.error('Error creating product:', err);
    }
  };

  const handleUpdateProduct = async (product) => {
    try {
      const response = await fetch(`${API_URL}/${product.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });
      if (!response.ok) throw new Error('Failed to update product');
      await fetchProducts();
      setEditingProduct(null);
    } catch (err) {
      setError(err.message);
      console.error('Error updating product:', err);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete product');
      await fetchProducts();
    } catch (err) {
      setError(err.message);
      console.error('Error deleting product:', err);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  return (
    <div className="app">
      <div className="header">
        <Container>
          <h1>CQRS Pattern Sample Application</h1>
          <p>Product Management System</p>
        </Container>
      </div>

      <Container className="container-main">
        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            {error}
            <button type="button" className="btn-close" onClick={() => setError(null)}></button>
          </div>
        )}

        <Row className="mb-4">
          <Col lg={6}>
            <Card>
              <Card.Header>
                <Card.Title className="mb-0">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </Card.Title>
              </Card.Header>
              <Card.Body>
                <ProductForm
                  onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}
                  initialProduct={editingProduct}
                  onCancel={editingProduct ? handleCancelEdit : null}
                />
              </Card.Body>
            </Card>
          </Col>

          <Col lg={6}>
            <Card>
              <Card.Header>
                <Card.Title className="mb-0">Statistics</Card.Title>
              </Card.Header>
              <Card.Body>
                <div className="stats">
                  <div className="stat-item">
                    <h4>{products.length}</h4>
                    <p>Total Products</p>
                  </div>
                  <div className="stat-item">
                    <h4>${(products.reduce((sum, p) => sum + p.price, 0)).toFixed(2)}</h4>
                    <p>Total Value</p>
                  </div>
                  <div className="stat-item">
                    <h4>${products.length > 0 ? (products.reduce((sum, p) => sum + p.price, 0) / products.length).toFixed(2) : '0.00'}</h4>
                    <p>Average Price</p>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col>
            <Card>
              <Card.Header>
                <Card.Title className="mb-0">Products</Card.Title>
              </Card.Header>
              <Card.Body>
                {loading && <div className="text-center"><div className="spinner-border" role="status"><span className="visually-hidden">Loading...</span></div></div>}
                {!loading && products.length === 0 && <p className="text-center text-muted">No products found. Add one to get started!</p>}
                {!loading && products.length > 0 && (
                  <ProductList
                    products={products}
                    onEdit={handleEditProduct}
                    onDelete={handleDeleteProduct}
                  />
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
