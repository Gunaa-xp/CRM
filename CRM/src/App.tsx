import React, { useState, useEffect, useMemo } from 'react';
import { Users, FileSpreadsheet, Plus } from 'lucide-react';
import { Customer, CustomerFormData } from './types';
import { getCustomersFromStorage, saveCustomersToStorage, generateId } from './utils/storage';
import { 
  fetchCustomersFromExcel, 
  addCustomerToExcel, 
  updateCustomerInExcel, 
  deleteCustomerFromExcel,
  syncWithExcel 
} from './services/excelService';
import CustomerTable from './components/CustomerTable';
import CustomerForm from './components/CustomerForm';
import CustomerModal from './components/CustomerModal';
import SearchFilter from './components/SearchFilter';

function App() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  // Load customers from Excel and localStorage on component mount
  useEffect(() => {
    loadCustomersFromExcel();
  }, []);

  // Save customers to localStorage whenever customers state changes
  useEffect(() => {
    saveCustomersToStorage(customers);
  }, [customers]);

  // Load customers from Excel sheet
  const loadCustomersFromExcel = async () => {
    setIsLoading(true);
    try {
      const excelCustomers = await fetchCustomersFromExcel();
      if (excelCustomers.length > 0) {
        setCustomers(excelCustomers);
      } else {
        // Fallback to localStorage if Excel is empty
        const storedCustomers = getCustomersFromStorage();
        setCustomers(storedCustomers);
      }
    } catch (error) {
      console.error('Error loading from Excel:', error);
      // Fallback to localStorage
      const storedCustomers = getCustomersFromStorage();
      setCustomers(storedCustomers);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter customers based on search term and stage filter
  const filteredCustomers = useMemo(() => {
    return customers.filter(customer => {
      const matchesSearch = searchTerm === '' || 
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStage = stageFilter === '' || customer.stage === stageFilter;
      
      return matchesSearch && matchesStage;
    });
  }, [customers, searchTerm, stageFilter]);

  const handleAddCustomer = async (formData: CustomerFormData) => {
    const newCustomer: Customer = {
      id: generateId(),
      ...formData,
      createdDate: new Date().toISOString(),
    };
    
    // Add to Excel first
    const success = await addCustomerToExcel(newCustomer);
    if (success) {
      setCustomers([...customers, newCustomer]);
    } else {
      // If Excel fails, still add locally
      setCustomers([...customers, newCustomer]);
      alert('Added locally. Excel sync may have failed.');
    }
    setCustomers([...customers, newCustomer]);
  };

  const handleUpdateCustomer = async (formData: CustomerFormData) => {
    if (!editingCustomer) return;
    
    const updatedCustomer = { ...editingCustomer, ...formData };
    
    // Update in Excel first
    const success = await updateCustomerInExcel(updatedCustomer);
    if (success) {
      setCustomers(customers.map(customer =>
        customer.id === editingCustomer.id ? updatedCustomer : customer
      ));
    } else {
      // If Excel fails, still update locally
      setCustomers(customers.map(customer =>
        customer.id === editingCustomer.id ? updatedCustomer : customer
      ));
      alert('Updated locally. Excel sync may have failed.');
    }
    
    setEditingCustomer(null);
  };

  const handleDeleteCustomer = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      // Delete from Excel first
      const success = await deleteCustomerFromExcel(id);
      if (success) {
        setCustomers(customers.filter(customer => customer.id !== id));
      } else {
        // If Excel fails, still delete locally
        setCustomers(customers.filter(customer => customer.id !== id));
        alert('Deleted locally. Excel sync may have failed.');
      }
    }
  };

  const handleViewCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsModalOpen(true);
  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setIsFormOpen(true);
  };

  const getTotalValue = () => {
    return customers
      .reduce((sum, customer) => sum + customer.value, 0);
  };

  const getStageCount = (stage: Customer['stage']) => {
    return filteredCustomers.filter(c => c.stage === stage).length;
  };

  return (
    <div className="app">
      <div className="main-container">
        {/* Header */}
        <div className="header">
          <div className="header-content">
            <div className="header-left">
              <div className="header-icon">
                <FileSpreadsheet />
              </div>
              <div>
                <h1 className="header-title">Customer Relationship Management</h1>
                <p className="header-subtitle">Manage your customers with Excel integration</p>
              </div>
            </div>
            <button
              onClick={() => setIsFormOpen(true)}
              className="add-button"
            >
              <Plus />
              Add Customer
            </button>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <p className="stat-label">Total Customers</p>
              <p className="stat-value">{filteredCustomers.length}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Active Customers</p>
              <p className="stat-value green">{getStageCount('Customer')}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Prospects</p>
              <p className="stat-value blue">{getStageCount('Prospect')}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Total Portfolio Value</p>
              <p className="stat-value">
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'INR',
                  minimumFractionDigits: 0,
                }).format(getTotalValue())}
              </p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          stageFilter={stageFilter}
          onStageFilterChange={setStageFilter}
        />

        {/* Customer Table */}
        <CustomerTable
          customers={filteredCustomers}
          onView={handleViewCustomer}
          onEdit={handleEditCustomer}
          onDelete={handleDeleteCustomer}
        />

        {/* Customer Form Modal */}
        <CustomerForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingCustomer(null);
          }}
          onSubmit={editingCustomer ? handleUpdateCustomer : handleAddCustomer}
          customer={editingCustomer}
          title={editingCustomer ? 'Edit Customer' : 'Add New Customer'}
        />

        {/* Customer Details Modal */}
        <CustomerModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedCustomer(null);
          }}
          customer={selectedCustomer}
        />
      </div>
    </div>
  );
}

export default App;