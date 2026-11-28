import React, { FC } from 'react';
import styled from '@emotion/styled';

// A white 3x3 board of project tiles. Grid lines are drawn only between the
// squares (no extra lines along the frame), and the board is exactly 3x3.
const TILE = 37; // rem, size of a project tile
const GAP = 3; // rem, space between tiles (the grid line sits in the middle)
const PAD = 3; // rem, inner padding between the tiles and the frame
const line = (n: number) => `calc(${PAD + n * (TILE + GAP) - GAP / 2 - 0.5}rem)`;
const LINE = 'linear-gradient(var(--light-grey), var(--light-grey))';

const GridContainer = styled.div`
  align-self: start;
  width: max-content;
  padding: ${PAD}rem;

  background-color: var(--white);
  background-image: ${LINE}, ${LINE}, ${LINE}, ${LINE};
  background-repeat: no-repeat;
  background-size: 1rem 100%, 1rem 100%, 100% 1rem, 100% 1rem;
  background-position: ${line(1)} 0, ${line(2)} 0, 0 ${line(1)}, 0 ${line(2)};

  border: 2rem solid var(--darker-grey);
  border-radius: 3rem;
  box-shadow: 4rem 4rem rgb(0, 0, 0, 0.35);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, ${TILE}rem);
  grid-template-rows: repeat(3, ${TILE}rem);
  gap: ${GAP}rem;
`;

const PokedexSelector: FC = ({ children }) => (
  <GridContainer>
    <Grid>
      {children}
    </Grid>
  </GridContainer>
);

export default PokedexSelector;
