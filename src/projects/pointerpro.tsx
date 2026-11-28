import React from 'react';
import { Project } from '../types/project';
import PointerProLogo from '../assets/projects/pointerpro/pointerpro-logo.png';
import PointerProSprite from '../assets/projects/pointerpro/pointerpro-sprite.png';

export const PointerPro: Project = {
  id: 0,
  name: 'PointerPro',
  category: 'Animation Engine',
  participation: true,
  stack: ['c'],
  color: '#5B8CF0',
  img: PointerProLogo,
  sprite: PointerProSprite,
  link: 'https://github.com/Misudutta/PointerPro-Animate',
  description: [
    <span key={0}>
      A fast, memory-efficient animation engine written in pure C, with no
      libraries beyond the standard libc.
    </span>,
    <span key={1}>
      Sprites are stored exactly once in memory, no matter how many times
      they{'\''}re placed or duplicated across animations.
    </span>,
    <span key={2}>
      Layers are a linked list, so placing a sprite and moving it to the top
      or bottom layer all run in O(1) time.
    </span>,
    <span key={3}>
      Sprites move with real physics: p = p0 + vt + at{'\u00B2'}/2, using
      starting position, velocity and acceleration.
    </span>,
    <span key={4}>
      Frames are built from ARGB32 bitmaps, rectangles and circles, with a
      1-bit alpha mask deciding which pixels get drawn.
    </span>,
    <span key={5}>
      Every malloc has its free: no global state, no VLAs, and zero leaks
      under AddressSanitizer.
    </span>,
  ],
};
