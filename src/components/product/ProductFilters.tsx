'use client';

import { useState } from 'react';

interface ProductFiltersProps {
  onFilterChange: (filters: FilterState) => void;
  loading?: boolean;
}

export interface FilterState {
  category: string;
  sortBy: string;
  priceRange: string;
  searchQuery: string;
}

const categories = [
  { value: '', label: 'All Categories' },
  { value: 'security', label: 'Security Systems' },
  { value: 'solar', label: 'Solar Solutions' },
  { value: 'software', label: 'Software & Development' },
  { value: 'networking', label: 'Networking' },
];

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name_asc', label: 'Name: A to Z' },
  { value: 'name_desc', label: 'Name: Z to A' },
];

const priceRanges = [
  { value: '', label: 'Any Price' },
  { value: '0-1000', label: 'Under $1,000' },
  { value: '1000-5000', label: '$1,000 - $5,000' },
  { value: '5000+', label: 'Over $5,000' },
];

export default function ProductFilters({ onFilterChange, loading }: ProductFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    sortBy: 'newest',
    priceRange: '',
    searchQuery: '',
  });

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const resetFilters = {
      category: '',
      sortBy: 'newest',
      priceRange: '',
      searchQuery: '',
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border p-6 mb-8">
      {/* Search Bar */}
      <div className="mb-6">
        <label htmlFor="search" className="block text-sm font-medium text-card-foreground mb-2">
          Search Products
        </label>
        <input
          type="text"
          id="search"
          placeholder="Search by product name or description..."
          value={filters.searchQuery}
          onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
          className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition bg-background text-card-foreground"
          disabled={loading}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Category Filter */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-card-foreground mb-2">
            Category
          </label>
          <select
            id="category"
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition bg-background text-card-foreground"
            disabled={loading}
          >
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div>
          <label htmlFor="sort" className="block text-sm font-medium text-card-foreground mb-2">
            Sort By
          </label>
          <select
            id="sort"
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition bg-background text-card-foreground"
            disabled={loading}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-card-foreground mb-2">
            Price Range
          </label>
          <select
            id="price"
            value={filters.priceRange}
            onChange={(e) => handleFilterChange('priceRange', e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition bg-background text-card-foreground"
            disabled={loading}
          >
            {priceRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filters & Clear Button */}
      <div className="flex flex-wrap items-center justify-between mt-6 pt-6 border-t border-border">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {filters.category && (
            <span className="bg-primary/20 text-primary px-2 py-1 rounded text-xs font-medium">
              {categories.find(c => c.value === filters.category)?.label}
            </span>
          )}
          {filters.priceRange && (
            <span className="bg-secondary/20 text-secondary px-2 py-1 rounded text-xs font-medium">
              {priceRanges.find(p => p.value === filters.priceRange)?.label}
            </span>
          )}
          {filters.searchQuery && (
            <span className="bg-accent/20 text-accent px-2 py-1 rounded text-xs font-medium">
              Search: {filters.searchQuery}
            </span>
          )}
        </div>

        <button
          onClick={clearFilters}
          className="text-sm text-muted-foreground hover:text-card-foreground transition px-3 py-1 border border-border rounded hover:bg-card"
          disabled={loading}
        >
          Clear All
        </button>
      </div>
    </div>
  );
}