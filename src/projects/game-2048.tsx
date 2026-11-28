import React from 'react';
import { Project } from '../types/project';
import Game2048Logo from '../assets/projects/2048/2048-logo.png';
import Game2048Sprite from '../assets/projects/2048/2048-sprite.png';

export const Game2048: Project = {
  id: 0,
  name: '2048',
  category: 'Puzzle Game',
  participation: true,
  stack: ['java'],
  color: '#EDC22E',
  img: Game2048Logo,
  sprite: Game2048Sprite,
  link: 'https://github.com/Misudutta/2048-Java-Game',
  description: [
    <span key={0}>
      The classic 2048 sliding puzzle, built from scratch in Java using the
      Processing library for rendering.
    </span>,
    <span key={1}>
      Slide every tile UP, DOWN, LEFT or RIGHT. When two equal tiles collide
      they merge and double... 2 + 2 = 4, 512 + 512 = 1024!
    </span>,
    <span key={2}>
      After every move a new 2 or 4 spawns, so the board keeps filling up.
      One bad move and the whole grid locks. GAME OVER.
    </span>,
    <span key={3}>
      The board size is set at launch: 4x4 for the classic game, or crank
      it up to 6x6 or 8x8 for pure chaos.
    </span>,
    <span key={4}>
      A live timer tracks how long you survive, and you can click any empty
      cell to spawn a tile yourself.
    </span>,
    <span key={5}>
      Press {'\''}r{'\''} to restart. You{'\''}ll need it.
    </span>,
  ],
};
