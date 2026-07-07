import { useEffect, useRef } from 'react';
import { useCursor } from '../hooks/usePortfolio';

/**
 * Custom animated cursor — dot + lagging ring
 */
const Cursor = () => {
  const { dotRef, ringRef } = useCursor();

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
};

export default Cursor;
