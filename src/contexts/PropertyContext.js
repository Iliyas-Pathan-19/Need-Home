import React, { createContext, useContext, useMemo, useState } from 'react';

const PropertyContext = createContext(null);

export const PropertyProvider = ({ children }) => {
    const [filters, setFilters] = useState({ city: '', type: '', minPrice: '', maxPrice: '' });
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(false);

    const value = useMemo(() => ({ filters, setFilters, properties, setProperties, loading, setLoading }), [filters, properties, loading]);

    return <PropertyContext.Provider value={value}>{children}</PropertyContext.Provider>;
};

export const useProperties = () => useContext(PropertyContext);
