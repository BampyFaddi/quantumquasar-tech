'use client';

import { motion } from 'framer-motion';

interface BlogSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
  resultsCount: number;
}

export default function BlogSearch({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
  resultsCount
}: BlogSearchProps) {
  return (
    <motion.div 
      className="bg-card rounded-2xl p-6 mb-12 border border-border"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Search Input */}
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-2">
            Search Articles
          </label>
          <input
            type="text"
            placeholder="Search by title, content, or tags..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
          />
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-2">
            Filter by Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filters and Results Count */}
      <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-4">
          {(searchQuery || selectedCategory !== 'All') && (
            <>
              <span className="text-sm text-muted-foreground">
                Active filters:
              </span>
              <div className="flex flex-wrap gap-2">
                {searchQuery && (
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">
                    Search: {searchQuery}
                  </span>
                )}
                {selectedCategory !== 'All' && (
                  <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm">
                    {selectedCategory}
                  </span>
                )}
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {resultsCount} {resultsCount === 1 ? 'article' : 'articles'}
          </span>
          
          {(searchQuery || selectedCategory !== 'All') && (
            <button
              onClick={() => {
                onSearchChange('');
                onCategoryChange('All');
              }}
              className="text-sm text-muted-foreground hover:text-foreground transition"
            >
              Clear All
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}