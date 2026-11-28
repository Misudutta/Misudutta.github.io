import React, { useEffect, useRef } from 'react';
import styled from '@emotion/styled';

/*
 * Self-playing falling-block background.
 * Pieces drop into a board that covers the whole window; a small AI picks where
 * each one lands, full rows flash and clear, and when the stack gets too high
 * the board drains away and starts again.
 */

const Canvas = styled.canvas`
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: -2;
  display: block;
  pointer-events: none;
`;

// [base, light edge, dark edge]
const COLORS: [string, string, string][] = [
  ['#3DBE5A', '#8BE59E', '#23803A'], // green
  ['#3B7DD8', '#8DB8F0', '#244F94'], // blue
  ['#F2C230', '#FBE38A', '#B88A12'], // yellow
  ['#E04848', '#F29A9A', '#992B2B'], // red
];

type Cell = [number, number]; // [x, y]

const SHAPES: Cell[][] = [
  [[0, 0], [1, 0], [2, 0], [3, 0]], // I
  [[0, 0], [1, 0], [0, 1], [1, 1]], // O
  [[0, 0], [1, 0], [2, 0], [1, 1]], // T
  [[1, 0], [2, 0], [0, 1], [1, 1]], // S
  [[0, 0], [1, 0], [1, 1], [2, 1]], // Z
  [[0, 0], [0, 1], [1, 1], [2, 1]], // J
  [[2, 0], [0, 1], [1, 1], [2, 1]], // L
];

const normalise = (cells: Cell[]): Cell[] => {
  const minX = Math.min(...cells.map((c) => c[0]));
  const minY = Math.min(...cells.map((c) => c[1]));
  return cells.map(([x, y]) => [x - minX, y - minY] as Cell);
};

const rotations = (shape: Cell[]): Cell[][] => {
  const result: Cell[][] = [];
  const seen = new Set<string>();
  let cur = shape;
  for (let i = 0; i < 4; i++) {
    const n = normalise(cur);
    const key = n.map((c) => c.join(',')).sort().join(';');
    if (!seen.has(key)) {
      seen.add(key);
      result.push(n);
    }
    cur = cur.map(([x, y]) => [-y, x] as Cell);
  }
  return result;
};

const ALL_ROTATIONS = SHAPES.map(rotations);

type Board = number[][]; // board[y][x] = colour index, or -1 for empty

type Piece = { cells: Cell[], x: number, y: number, color: number };

const fits = (board: Board, cells: Cell[], px: number, py: number) => cells.every(([cx, cy]) => {
  const x = px + cx;
  const y = py + cy;
  if (x < 0 || x >= board[0].length || y >= board.length) return false;
  return y < 0 || board[y][x] === -1;
});

// Classic heuristic: fewer holes, lower and flatter stacks, more cleared lines.
const evaluate = (board: Board) => {
  const rows = board.length;
  const cols = board[0].length;
  const heights: number[] = [];
  let holes = 0;
  for (let x = 0; x < cols; x++) {
    let h = 0;
    let seenBlock = false;
    for (let y = 0; y < rows; y++) {
      if (board[y][x] !== -1) {
        if (!seenBlock) h = rows - y;
        seenBlock = true;
      } else if (seenBlock) {
        holes++;
      }
    }
    heights.push(h);
  }
  const aggregate = heights.reduce((a, b) => a + b, 0);
  let bumpiness = 0;
  for (let x = 0; x < cols - 1; x++) bumpiness += Math.abs(heights[x] - heights[x + 1]);
  const lines = board.filter((row) => row.every((c) => c !== -1)).length;
  return -0.51 * aggregate + 0.76 * lines * cols / 10 - 0.36 * holes * 4 - 0.18 * bumpiness;
};

const chooseMove = (board: Board, shapeIndex: number) => {
  let best: { cells: Cell[], x: number, score: number } | null = null;
  for (const cells of ALL_ROTATIONS[shapeIndex]) {
    const width = Math.max(...cells.map((c) => c[0])) + 1;
    for (let x = 0; x <= board[0].length - width; x++) {
      let y = -4;
      if (!fits(board, cells, x, y)) continue;
      while (fits(board, cells, x, y + 1)) y++;
      if (cells.some(([, cy]) => y + cy < 0)) continue;
      const trial = board.map((row) => row.slice());
      cells.forEach(([cx, cy]) => {
        trial[y + cy][x + cx] = 0;
      });
      const score = evaluate(trial) + Math.random() * 0.8; // a little randomness for variety
      if (!best || score > best.score) best = { cells, x, score };
    }
  }
  return best;
};

const BlockRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cell = 0;
    let cols = 0;
    let rows = 0;
    let board: Board = [];
    let piece: Piece | null = null;
    let flashing: number[] = [];
    let flashTicks = 0;
    let draining = false;

    const emptyBoard = () => Array.from({ length: rows }, () => Array(cols).fill(-1));

    const setup = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // 1rem on this site is 0.185vw (0.7vw on tall screens); a block is 16rem.
      const rem = (w / h >= 1 ? 0.185 : 0.7) * w / 100;
      cell = Math.max(16, Math.round(16 * rem));
      cols = Math.ceil(w / cell);
      rows = Math.ceil(h / cell);
      board = emptyBoard();
      piece = null;
      flashing = [];
      draining = false;
    };

    const drawBlock = (gx: number, gy: number, color: number, flash = false) => {
      const [base, light, dark] = COLORS[color];
      const x = gx * cell;
      const y = gy * cell;
      const p = cell / 8; // one "pixel" of the 8x8 block
      ctx.fillStyle = '#081129';
      ctx.fillRect(x, y, cell, cell);
      ctx.fillStyle = flash ? '#FFFFFF' : base;
      ctx.fillRect(x + p * 0.5, y + p * 0.5, cell - p, cell - p);
      if (flash) return;
      ctx.fillStyle = light;
      ctx.fillRect(x + p * 0.5, y + p * 0.5, cell - p, p);
      ctx.fillRect(x + p * 0.5, y + p * 0.5, p, cell - p);
      ctx.fillStyle = dark;
      ctx.fillRect(x + p * 0.5, y + cell - p * 1.5, cell - p, p);
      ctx.fillRect(x + cell - p * 1.5, y + p * 0.5, p, cell - p);
      ctx.fillStyle = light;
      ctx.fillRect(x + p * 2, y + p * 2, p, p); // glint
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height); // transparent: the night sky shows through
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (board[y][x] !== -1) drawBlock(x, y, board[y][x], flashing.includes(y) && flashTicks % 2 === 0);
        }
      }
      if (piece) {
        const { cells, x, y, color } = piece;
        cells.forEach(([cx, cy]) => {
          if (y + cy >= 0) drawBlock(x + cx, y + cy, color);
        });
      }
    };

    const spawn = () => {
      const shape = Math.floor(Math.random() * SHAPES.length);
      const move = chooseMove(board, shape);
      if (!move) {
        draining = true;
        return;
      }
      piece = { cells: move.cells, x: move.x, y: -4, color: Math.floor(Math.random() * COLORS.length) };
    };

    const lockPiece = () => {
      if (!piece) return;
      const { cells, x, y, color } = piece;
      cells.forEach(([cx, cy]) => {
        if (y + cy >= 0) board[y + cy][x + cx] = color;
      });
      piece = null;
      flashing = board.map((row, i) => (row.every((c) => c !== -1) ? i : -1)).filter((i) => i >= 0);
      flashTicks = 0;
      // Stack reached the top few rows: drain the board and start over.
      if (board.slice(0, 3).some((row) => row.some((c) => c !== -1))) draining = true;
    };

    const tick = (render = true) => {
      if (draining) {
        board.pop();
        board.unshift(Array(cols).fill(-1));
        if (board.every((row) => row.every((c) => c === -1))) draining = false;
      } else if (flashing.length) {
        flashTicks++;
        if (flashTicks >= 6) {
          board = board.filter((_, i) => !flashing.includes(i));
          while (board.length < rows) board.unshift(Array(cols).fill(-1));
          flashing = [];
        }
      } else if (!piece) {
        spawn();
      } else if (fits(board, piece.cells, piece.x, piece.y + 1)) {
        piece.y++;
      } else {
        lockPiece();
      }
      if (render) draw();
    };

    // Play some moves instantly so the page starts with a half-built stack
    // instead of an empty board. With reduced motion, that stack is all you see.
    const prefill = () => {
      const target = Math.floor(cols * rows * (reduceMotion ? 0.45 : 0.25));
      let filled = 0;
      for (let i = 0; i < 20000 && filled < target && !draining; i++) {
        tick(false);
        filled = board.reduce((a, row) => a + row.filter((c) => c !== -1).length, 0);
      }
      draining = false;
      flashing = [];
      piece = null;
      draw();
    };

    setup();
    prefill();

    const interval = reduceMotion ? undefined : window.setInterval(() => tick(), 70);
    const onResize = () => {
      setup();
      prefill();
    };
    window.addEventListener('resize', onResize);
    return () => {
      if (interval) window.clearInterval(interval);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <Canvas ref={canvasRef} aria-hidden="true" />;
};

export default BlockRain;
