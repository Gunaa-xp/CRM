import React from 'react';
import { Eye, Edit3, Trash2 } from 'lucide-react';
import { Customer } from '../types';

interface CustomerTableProps {
  customers: Customer[];
  onView: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (id: string) => void;
}

const CustomerTable: React.FC<CustomerTableProps> = ({
  customers,
  onView,
  onEdit,
  onDelete,
}) => {
  const getStageClass = (stage: Customer['stage']) => {
    switch (stage) {
      case 'Lead': return 'stage-badge lead';
      case 'Prospect': return 'stage-badge prospect';
      case 'Customer': return 'stage-badge customer';
      case 'Lost': return 'stage-badge lost';
      default: return 'stage-badge';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (customers.length === 0) {
    return (
      <div className="table-container">
        <div className="table-grid table-header">
          <div className="table-cell">#</div>
          <div className="table-cell">Name</div>
          <div className="table-cell">Company</div>
          <div className="table-cell">Email</div>
          <div className="table-cell">Phone</div>
          <div className="table-cell">Stage</div>
          <div className="table-cell">Owner</div>
          <div className="table-cell">Value</div>
          <div className="table-cell">Actions</div>
        </div>
        <div className="empty-state">
          No customers found
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      {/* Excel-like Grid Header */}
      <div className="table-grid table-header">
        <div className="table-cell">#</div>
        <div className="table-cell">Name</div>
        <div className="table-cell">Company</div>
        <div className="table-cell">Email</div>
        <div className="table-cell">Phone</div>
        <div className="table-cell">Stage</div>
        <div className="table-cell">Owner</div>
        <div className="table-cell">Value</div>
        <div className="table-cell">Actions</div>
      </div>

      {/* Excel-like Grid Rows */}
      {customers.map((customer, index) => (
        <div key={customer.id} className="table-grid table-row">
          {/* Row Number */}
          <div className="table-cell row-number">
            {index + 1}
          </div>
          
          {/* Name */}
          <div className="table-cell name">
            {customer.name}
          </div>
          
          {/* Company */}
          <div className="table-cell">
            {customer.company}
          </div>
          
          {/* Email */}
          <div className="table-cell email">
            {customer.email}
          </div>
          
          {/* Phone */}
          <div className="table-cell">
            {customer.phone || '-'}
          </div>
          
          {/* Stage */}
          <div className="table-cell">
            <span className={getStageClass(customer.stage)}>
              {customer.stage}
            </span>
          </div>
          
          {/* Owner */}
          <div className="table-cell">
            {customer.owner}
          </div>
          
          {/* Value */}
          <div className="table-cell value">
            {formatCurrency(customer.value)}
          </div>
          
          {/* Actions */}
          <div className="table-cell actions">
            <button
              onClick={() => onView(customer)}
              className="action-button view"
              title="View Details"
            >
              <Eye />
            </button>
            <button
              onClick={() => onEdit(customer)}
              className="action-button edit"
              title="Edit Customer"
            >
              <Edit3 />
            </button>
            <button
              onClick={() => onDelete(customer.id)}
              className="action-button delete"
              title="Delete Customer"
            >
              <Trash2 />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CustomerTable;