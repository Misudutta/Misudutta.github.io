import React from 'react';
import { Project } from '../types/project';
import CitadelsLogo from '../assets/projects/citadels/citadels-logo.png';
import CitadelsSprite from '../assets/projects/citadels/citadels-sprite.png';

export const Citadels: Project = {
  id: 0,
  name: 'Citadels',
  category: 'Strategy Card Game',
  participation: true,
  stack: ['java'],
  color: '#3A8FC4',
  img: CitadelsLogo,
  sprite: CitadelsSprite,
  link: 'https://github.com/Misudutta/Citadels-Java-Game',
  description: [
    <span key={0}>
      A command-line Java version of the Citadels card game. Race to build
      8 districts and the most magnificent city in the realm!
    </span>,
    <span key={1}>
      Each round you secretly pick 1 of 8 characters... but the Assassin, Thief
      and Warlord are all out to get you.
    </span>,
    <span key={2}>
      Supports 4-7 players: you versus computer opponents that hoard gold,
      switch roles when their hand runs dry, and build their best district.
    </span>,
    <span key={3}>
      Collect gold, draw cards and build districts with simple commands
      like {'\''}hand{'\''}, {'\''}build 2{'\''} and {'\''}end{'\''}.
    </span>,
    <span key={4}>
      A full save/load system stores the game as JSON, so you can pick up
      right where you left off.
    </span>,
  ],
};
