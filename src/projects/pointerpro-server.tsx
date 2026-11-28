import React from 'react';
import { Project } from '../types/project';
import ServerLogo from '../assets/projects/pointerpro-server/server-logo.png';
import ServerSprite from '../assets/projects/pointerpro-server/server-sprite.png';

export const PointerProServer: Project = {
  id: 0,
  name: 'RPC Server',
  category: 'PointerPro Backend',
  participation: true,
  stack: ['c'],
  color: '#2F6FD6',
  img: ServerLogo,
  sprite: ServerSprite,
  link: 'https://github.com/Misudutta/Server-Backend-PointerPro',
  description: [
    <span key={0}>
      A multi-user server for PointerPro Animate, written in C. Many users can
      build animations together on shared canvases.
    </span>,
    <span key={1}>
      Clients connect using POSIX signals, then talk to the server over a pair
      of named pipes (FIFOs) using Remote Procedure Calls.
    </span>,
    <span key={2}>
      A fixed-size pthread pool with a producer-consumer queue runs independent
      RPCs in parallel while keeping each client{'\''}s requests in order.
    </span>,
    <span key={3}>
      Users log in, share canvases with each other, and sync up with barriers
      that wait until everyone sharing the canvas arrives.
    </span>,
    <span key={4}>
      Finished animations are rendered to .mp4 with ffmpeg.
    </span>,
    <span key={5}>
      Handles crashed clients, cleans up every FIFO and frees all memory...
      no leaks, no dangling pointers.
    </span>,
  ],
};
