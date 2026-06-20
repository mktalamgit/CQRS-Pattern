import React, { useState, useEffect } from 'react';
import { Form, Button } from 'react-bootstrap';
import './ProductForm.css';

const ProductForm = ({ onSubmit, initialProduct, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialProduct) {
      setFormData({
        name: initialProduct.name,
        price: initialProduct.price.toString(),
      });
    } else {
      setFormData({
        name: '',
        price: '',
      });
    }
  }, [initialProduct]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Product name must be at least 3 characters';
    }

    if (!formData.price) {
      newErrors.price = 'Price is required';
    } else if (isNaN(formData.price) || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Price must be a positive number';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await onSubmit({
        id: initialProduct?.id,
        name: formData.name.trim(),
        price: parseFloat(formData.price),
      });

      // Reset form
      setFormData({
        name: '',
        price: '',
      });
      setErrors({});
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="product-form">
      <Form.Group className="mb-3">
        <Form.Label>Product Name *</Form.Label>
        <Form.Control
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter product name"
          isInvalid={!!errors.name}
        />
        <Form.Control.Feedback type="invalid">
          {errors.name}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Price ($) *</Form.Label>
        <Form.Control
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Enter price"
          step="0.01"
          min="0"
          isInvalid={!!errors.price}
        />
        <Form.Control.Feedback type="invalid">
          {errors.price}
        </Form.Control.Feedback>
      </Form.Group>

      <div className="form-actions">
        <Button
          variant="primary"
          type="submit"
          disabled={loading}
          className="w-100 mb-2"
        >
          {loading ? 'Processing...' : (initialProduct ? 'Update Product' : 'Add Product')}
        </Button>
        {initialProduct && onCancel && (
          <Button
            variant="secondary"
            onClick={onCancel}
            className="w-100"
            disabled={loading}
          >
            Cancel
          </Button>
        )}
      </div>
    </Form>
  );
};

export default ProductForm;
