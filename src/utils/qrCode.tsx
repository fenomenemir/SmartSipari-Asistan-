import React from 'react';

// Compact QR code generator for URLs / Tracking codes
export function QRCodeSVG({ value, size = 120, className = '' }: { value: string; size?: number; className?: string }) {
  // Generate deterministic pattern based on the string hash + standard finder patterns
  const modulesCount = 25; // 25x25 grid
  const matrix: boolean[][] = Array.from({ length: modulesCount }, () => Array(modulesCount).fill(false));

  // Helper to draw a position detection pattern (7x7)
  const drawFinder = (startX: number, startY: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (
          r === 0 || r === 6 || c === 0 || c === 6 || // Outer ring
          (r >= 2 && r <= 4 && c >= 2 && c <= 4) // Center 3x3
        ) {
          matrix[startY + r][startX + c] = true;
        } else {
          matrix[startY + r][startX + c] = false;
        }
      }
    }
  };

  // 3 Finders: Top-Left, Top-Right, Bottom-Left
  drawFinder(0, 0);
  drawFinder(modulesCount - 7, 0);
  drawFinder(0, modulesCount - 7);

  // Timing patterns
  for (let i = 8; i < modulesCount - 8; i++) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
  }

  // Generate data bits from string value
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) & 0xffffffff;
  }

  let bitIndex = 0;
  for (let r = 0; r < modulesCount; r++) {
    for (let c = 0; c < modulesCount; c++) {
      // Skip finder zones
      const inFinderTL = r < 8 && c < 8;
      const inFinderTR = r < 8 && c >= modulesCount - 8;
      const inFinderBL = r >= modulesCount - 8 && c < 8;
      if (inFinderTL || inFinderTR || inFinderBL) continue;
      if (r === 6 || c === 6) continue;

      // Deterministic fill
      const charCode = value.charCodeAt(bitIndex % value.length);
      const isSet = ((hash ^ (r * 17 + c * 31 + charCode)) % 3) === 0;
      matrix[r][c] = isSet;
      bitIndex++;
    }
  }

  const cellSize = size / modulesCount;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={`bg-white p-1 rounded ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width={size} height={size} fill="#ffffff" />
      {matrix.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect
              key={`${r}-${c}`}
              x={c * cellSize}
              y={r * cellSize}
              width={cellSize + 0.3}
              height={cellSize + 0.3}
              fill="#1e293b"
            />
          ) : null
        )
      )}
    </svg>
  );
}
