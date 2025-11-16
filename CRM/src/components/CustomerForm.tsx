import React, { useState, useEffect } from 'react';
import { X, Save, User } from 'lucide-react';
import { Customer, CustomerFormData } from '../types';

interface CustomerFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CustomerFormData) => void;
  customer?: Customer | null;
  title: string;
}

const CustomerForm: React.FC<CustomerFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  customer,
  title,
}) => {
  const [formData, setFormData] = useState<CustomerFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    stage: 'Lead',
    owner: '',
    value: 0,
  });

  const [errors, setErrors] = useState<Partial<CustomerFormData>>({});

  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name,
        company: customer.company,
        email: customer.email,
        phone: customer.phone,
        stage: customer.stage,
        owner: customer.owner,
        value: customer.value,
      });
    } else {
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        stage: 'Lead',
        owner: '',
        value: 0,
      });
    }
    setErrors({});
  }, [customer, isOpen]);

  const validateForm = (): boolean => {
    const newErrors: Partial<CustomerFormData> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.company.trim()) newErrors.company = 'Company is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.owner.trim()) newErrors.owner = 'Owner is required';
    if (formData.value < 0) newErrors.value = 'Value must be positive';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      onClose();
    }
  };

  const handleChange = (field: keyof CustomerFormData, value: string | number) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">
            <User />
            <h2>{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="modal-close"
          >
            <X />
          </button>
        </div>

        <div className="modal-content">
          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label className="form-label">
                Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className={`form-input ${errors.name ? 'error' : ''}`}
              />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Company *
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => handleChange('company', e.target.value)}
                className={`form-input ${errors.company ? 'error' : ''}`}
              />
              {errors.company && <p className="form-error">{errors.company}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Email *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className={`form-input ${errors.email ? 'error' : ''}`}
              />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Phone
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Stage *
              </label>
              <select
                value={formData.stage}
                onChange={(e) => handleChange('stage', e.target.value as Customer['stage'])}
                className="form-select"
              >
                <option value="Lead">Lead</option>
                <option value="Prospect">Prospect</option>
                <option value="Customer">Customer</option>
                <option value="Lost">Lost</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                Owner *
              </label>
              <input
                type="text"
                value={formData.owner}
                onChange={(e) => handleChange('owner', e.target.value)}
                className={`form-input ${errors.owner ? 'error' : ''}`}
              />
              {errors.owner && <p className="form-error">{errors.owner}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Value (₹)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Enter value"
                value={formData.value}
                onFocus={(e) => {
                  if (e.target.value === '0') {
                    handleChange('value', '');
                  }
                }}
                onChange={(e) => handleChange('value', parseFloat(e.target.value) || 0)}
                className={`form-input ${errors.value ? 'error' : ''}`}
              />
              {errors.value && <p className="form-error">{errors.value}</p>}
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={onClose}
                className="form-button secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="form-button primary"
              >
                <Save />
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CustomerForm;