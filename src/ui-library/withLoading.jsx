import React from "react";

function withLoading(WrappedComponent) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <p style={{ fontWeight: "600", padding: "10px 0" }}>Loading...</p>;
    }
    return <WrappedComponent {...props} />;
  };
}

export default withLoading;