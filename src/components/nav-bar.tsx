import React, { useContext, FC } from 'react';
import styled from '@emotion/styled';
import Arrow from './arrow';
import LandscapeContext from '../contexts/landscape-context';

const Bar = styled.div`
  height: 16rem;
  border-bottom: 2rem solid var(--black);
  display: flex;
  box-shadow:
    0rem 5rem rgb(0, 0, 0, 0.1),
    0rem 7rem rgb(0, 0, 0, 0.1),
    0rem 9rem rgb(0, 0, 0, 0.1);

  position: relative;
`;

const Side = styled.div`
  background: var(--lighter-grey);
  min-width: 7rem;
`;

const Middle = styled.div`
  background: var(--white);
  flex-grow: 1;
  border-bottom: 1rem solid var(--lighter-grey);
  border-left: 2rem solid var(--lighter-grey);
  border-right: 2rem solid var(--lighter-grey);

  display: flex;
  align-items: center;
  padding-left: 10rem;
  padding-right: 10rem;
`;

const Title = styled.span`
  flex-grow: 1;
  cursor: pointer;

  color: var(--darker-grey);
  font-family: pokemondppt, sans-serif;
  font-size: 16rem;
  letter-spacing: 0.5rem;
  text-shadow: 1rem 0 var(--darker-grey), 1.5rem 1.5rem var(--lighter-grey);
`;

const LinkContainer = styled.div`
  height: 75%;
  margin-left: 4rem;
  align-self: flex-end;
`;

const Link = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    1rem 0rem var(--light-grey),
    -1rem 0rem var(--light-grey),
    0rem 1rem var(--light-grey),
    0rem -1rem var(--light-grey);

  background: var(--white);

  color: var(--black);
  text-decoration: none;
  font-family: "Super Smash TV";
  font-size: 12rem;

  height: 75%;

  transition: 0.1s;

  &:hover {
    box-shadow:
      1rem 0rem var(--red),
      -1rem 0rem var(--red),
      0rem 1rem var(--red),
      0rem -1rem var(--red);

    background: var(--lighter-grey);
  }
`;

const NavBar: FC<{onClick: React.MouseEventHandler<HTMLElement>}> = ({ onClick }) => {
  const landscape = useContext(LandscapeContext);

  return (
    <Bar>
      <Side />
      <div
        onClick={onClick}
        style={{ position: 'absolute', top: '4rem', left: '2rem', cursor: 'pointer', visibility: 'hidden' }}
      >
        <Arrow />
      </div>
      <Middle>
        <Title onClick={onClick}>ANUBHAV DUTTA</Title>

        <LinkContainer>
          <Link href='https://github.com/Misudutta' target='_blank' rel="noreferrer">
            {landscape ? 'GitHub' : 'GH'}
          </Link>
        </LinkContainer>

        <LinkContainer>
          <Link href='https://www.linkedin.com/in/anubhav-dutta-5911b2332/' target='_blank' rel="noreferrer">
            {landscape ? 'LinkedIn' : 'LI'}
          </Link>
        </LinkContainer>
      </Middle>
      <Side />

    </Bar>
  );
};

export default NavBar;
