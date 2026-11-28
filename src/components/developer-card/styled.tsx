import { FC } from 'react';
import styled from '@emotion/styled';
import AvatarSprite from '../../assets/avatar/anubhav.png';
import { Experience } from '../../types/experience';

export const Card: FC<{backgroundColor: string, landscape?: boolean}>
= styled.div(({ backgroundColor, landscape = false }) => ({
  width: landscape ? '244rem' : '120rem',
  height: landscape ? '180rem' : '220rem',
  borderRadius: '2rem',
  border: '1rem solid var(--white)',
  outline: '3rem solid var(--grey)',
  background: backgroundColor,
  position: 'relative',
  overflow: 'hidden',
  // transition: '0.3s',
  display: 'flex',
  flexDirection: 'column',
}));

export const ContentLayout = styled.div`
  display: grid;
  grid-template-columns: 7fr 5fr;
  height: 100%;
`;

// `light` = dark text for the white card; otherwise white text for a coloured (badge) card.
export const Title: FC<{small?: boolean, light?: boolean}> = styled.div(({ small = false, light = false }) => `
  font-family: pokemondppt;
  color: ${light ? 'var(--darker-grey)' : 'var(--white)'};
  font-weight: bold;
  font-size: ${small ? '12rem' : '16rem'};
  text-transform: uppercase;
  letter-spacing: 0.3rem;

  margin: 4rem 4rem;

  text-shadow: ${light
    ? '0.4rem 0 var(--darker-grey), 1.2rem 1.2rem rgb(0, 0, 0, 0.15)' // slightly thicker strokes + soft shadow
    : '1rem 1rem rgb(0, 0, 0, 0.4)'};
`);

export const Watermark: FC<{experience: Experience}> = styled.div(({ experience }) => ({
  position: 'absolute',
  top: '-40rem',
  right: '-100rem',
  width: '200rem',
  height: '200rem',
  opacity: 0.3,
  backgroundImage: `url(${experience.logo})`,
  backgroundRepeat: 'no-repeat',
  backgroundSize: 'contain',
  backgroundPosition: 'center',
}));

export const Avatar = styled.div`
  position: absolute;
  top: 10rem;
  right: 10rem;

  width: 80rem;
  height: 80rem;
  border-radius: 2rem;
  border: 1.5rem solid var(--dark-grey);

  background-color: rgb(255, 255, 255, 0.1);
  background-image: url(${AvatarSprite});
  background-repeat: no-repeat;
  background-size: 100%;
  background-position: center;
`;

export const Description: FC<{small?: boolean, light?: boolean}> = styled.div(({ small = false, light = false }) => {
  const tint = light ? 'rgb(0, 0, 0, 0.07)' : 'rgb(255, 255, 255, 0.3)';
  // light rows get a bold dark pixel border (square corners cut, like the badges)
  const edge = light ? 'var(--dark-grey)' : tint;
  const w = light ? '1.5rem' : '1rem';
  return `
  max-width: 130rem;
  min-height: ${small ? '8rem' : '10rem'};

  box-shadow:
    ${w} 0rem ${edge},
    -${w} 0rem ${edge},
    0rem ${w} ${edge},
    0rem -${w} ${edge};

  padding: 0 ${small ? '2rem' : '3rem'};
  color: ${light ? 'var(--darker-grey)' : 'var(--white)'};

  z-index: 1;

  font-family: pokemondppt;
  font-size: ${small ? '6rem' : '8rem'};

  background: ${tint};
`;
});

export const RowGroup = styled.div`
  display: grid;
  row-gap: 4rem;
  margin-bottom: 9rem;
  margin-left: 4rem;
  margin-right: 4rem;
`;

export const Row = styled(Description)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  text-transform: uppercase;
`;

export const BadgeRow = styled.div`
  width: 100%;
  background: var(--black);
  border-top: 1rem solid var(--darker-grey);
  border-bottom: 1rem solid var(--darker-grey);
  padding-bottom: 2rem;

  margin-bottom: 4rem;
`;

export const Badges = styled.div`
  margin-top: 3rem;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  row-gap: 2rem;
`;
