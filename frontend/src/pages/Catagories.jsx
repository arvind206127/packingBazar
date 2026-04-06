import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/categories');
        setCategories(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching categories:", error);
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) return <p>Loading categories...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Select Film Types</h2>
      <div className="grid grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="flex items-center p-2 border rounded shadow-sm">
            <input 
              type="checkbox" 
              id={`cat-${cat.id}`} 
              value={cat.id} 
              className="mr-2"
            />
            <label htmlFor={`cat-${cat.id}`}>{cat.category_name}</label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;