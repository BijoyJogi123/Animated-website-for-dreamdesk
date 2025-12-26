// src/components/Airplane.jsx
import React, { forwardRef } from 'react';

// Use forwardRef to pass the ref down to the underlying SVG element
const Airplane = forwardRef((props, ref) => (
  <svg
    ref={ref}
    id="airplane"
    className="absolute w-20 h-20"
    style={{
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)', // Center it initially
      opacity: 0, // Start hidden
      visibility: 'hidden',
    }}
    viewBox="0 0 512 512"
  >
    <path
      fill="#CBD5E0"
      d="M448 348.115c32.651-28.751 44.125-63.5 44.125-96.115 0-33.5-12.625-68.5-44.125-96.115-31.5-27.625-72.375-44.375-119.875-44.375h-50.125l-104.25 174.375L0 128l32 32 128 32-128 32 32 32 128-32 104.25 174.375h50.125c47.5 0 88.375-16.75 119.875-44.375z"
    />
  </svg>
));

export default Airplane;