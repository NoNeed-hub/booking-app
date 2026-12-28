function CategoryFilter({ categories, activeCategory, onSelectCategory }) {
  const containerStyle = {
    display: "flex",
    gap: "10px",
    margin: "20px 0",
    overflowX: "auto",
  };

  return (
    <div style={containerStyle}>
      {categories.map((category, index) => {
        const isActive = category === activeCategory;
        const buttonStyle = {
          padding: "8px 16px",
          borderRadius: "20px",
          border: "1px solid #007bff",
          backgroundColor: isActive ? "#007bff" : "#ffffff",
          color: isActive ? "#ffffff" : "#007bff",
          cursor: "pointer",
          fontWeight: "500",
        };

        return (
          <button
            key={index}
            style={buttonStyle}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryFilter;