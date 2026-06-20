import React from 'react';
import { Table, Button, Badge } from 'react-bootstrap';
import './ProductList.css';

const ProductList = ({ products, onEdit, onDelete }) => {
  if (products.length === 0) {
    return <p className="text-center text-muted">No products available</p>;
  }

  return (
    <div className="table-responsive">
      <Table striped hover className="mb-0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                <Badge bg="primary">{product.id}</Badge>
              </td>
              <td>
                <strong>{product.name}</strong>
              </td>
              <td>
                <Badge bg="success">${product.price.toFixed(2)}</Badge>
              </td>
              <td>
                <div className="btn-group-actions">
                  <Button
                    variant="warning"
                    size="sm"
                    onClick={() => onEdit(product)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(product.id)}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default ProductList;
