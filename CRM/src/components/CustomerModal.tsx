import React from 'react';
import { X, User, Building, Mail, Phone, Calendar, DollarSign, UserCheck } from 'lucide-react';
import { Customer } from '../types';

interface CustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: Customer | null;
}

const CustomerModal: React.FC<CustomerModalProps> = ({ isOpen, onClose, customer }) => {
  if (!isOpen || !customer) return null;

  const getStageClass = (stage: Customer['stage']) => {
    switch (stage) {
      case 'Lead': return 'stage-badge lead';
      case 'Prospect': return 'stage-badge prospect';
      case 'Customer': return 'stage-badge customer';
      case 'Lost': return 'stage-badge lost';
      default: return 'stage-badge';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">
            <User />
            <h2>Customer Details</h2>
          </div>
          <button
            onClick={onClose}
            className="modal-close"
          >
            <X />
          </button>
        </div>

        <div className="modal-content">
          <div className="customer-profile">
            <div className="customer-avatar">
              <User />
            </div>
            <h3 className="customer-name">{customer.name}</h3>
            <span className={getStageClass(customer.stage)}>
              {customer.stage}
            </span>
          </div>

          <div className="customer-details">
            <div className="detail-item">
              <Building />
              <div className="detail-content">
                <h4>Company</h4>
                <p>{customer.company}</p>
              </div>
            </div>

            <div className="detail-item">
              <Mail />
              <div className="detail-content">
                <h4>Email</h4>
                <p>
                  <a href={`mailto:${customer.email}`}>
                    {customer.email}
                  </a>
                </p>
              </div>
            </div>

            {customer.phone && (
              <div className="detail-item">
                <Phone />
                <div className="detail-content">
                  <h4>Phone</h4>
                  <p>
                    <a href={`tel:${customer.phone}`}>
                      {customer.phone}
                    </a>
                  </p>
                </div>
              </div>
            )}

            <div className="detail-item">
              <UserCheck />
              <div className="detail-content">
                <h4>Owner</h4>
                <p>{customer.owner}</p>
              </div>
            </div>

            <div className="detail-item">
              <DollarSign />
              <div className="detail-content">
                <h4>Value</h4>
                <p className="value">{formatCurrency(customer.value)}</p>
              </div>
            </div>

            <div className="detail-item">
              <Calendar />
              <div className="detail-content">
                <h4>Created Date</h4>
                <p>{formatDate(customer.createdDate)}</p>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              onClick={onClose}
              className="close-button"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerModal;