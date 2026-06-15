import React, { createContext, useContext, useState } from 'react';

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [searchVal, setSearchVal] = useState('');
  const [activeSearchQuery, setActiveSearchQuery] = useState('');

  const triggerSearch = () => {
    setActiveSearchQuery(searchVal);
  };

  const clearSearch = () => {
    setSearchVal('');
    setActiveSearchQuery('');
  };

  return (
    <SearchContext.Provider
      value={{
        searchVal,
        setSearchVal,
        activeSearchQuery,
        triggerSearch,
        clearSearch,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
}
