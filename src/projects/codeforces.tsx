import React from 'react';
import { Project } from '../types/project';
import CodeforcesLogo from '../assets/projects/codeforces/codeforces-logo.png';
import CodeforcesSprite from '../assets/projects/codeforces/codeforces-sprite.png';

export const Codeforces: Project = {
  id: 0,
  name: 'Codeforces',
  category: 'Competitive Coding',
  participation: true,
  stack: ['c++'],
  color: '#1F8ACB',
  img: CodeforcesLogo,
  sprite: CodeforcesSprite,
  link: 'https://codeforces.com/profile/TadaoAndo_Samurai',
  description: [
    <span key={0}>
      Achieved the rank of Expert on Codeforces with a rating of 1647, placing
      in the Top 25 in Australia!
    </span>,
    <span key={1}>
      Solved 316 problems in C++ across a total of 18 contests.
    </span>,
    <span key={2}>
      Techniques used: constructive algorithms, DFS / BFS, two pointers and
      ternary search...
    </span>,
    <span key={3}>
      ...plus bitmasks, combinatorics, dynamic programming and more.
    </span>,
  ],
};
