import React from 'react';
import { Search, Filter } from 'lucide-react';
import { Customer } from '../types';

interface SearchFilterProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  stageFilter: string;
  onStageFilterChange: (stage: string) => void;
}

const SearchFilter: React.FC<SearchFilterProps> = ({
  searchTerm,
  onSearchChange,
  stageFilter,
  onStageFilterChange,
}) => {
  return (
    <div className="search-filter">
      <div className="search-filter-content">
        <div className="search-input-container">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, company, or email..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-container">
          <Filter className="filter-icon" />
          <select
            value={stageFilter}
            onChange={(e) => onStageFilterChange(e.target.value)}
            className="filter-select"
          >
            <option value="">All Stages</option>
            <option value="Lead">Lead</option>
            <option value="Prospect">Prospect</option>
            <option value="Customer">Customer</option>
            <option value="Lost">Lost</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;