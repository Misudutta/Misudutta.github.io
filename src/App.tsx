import React, { FC, useState } from 'react';
import styled from '@emotion/styled';
import { useMediaQuery } from 'react-responsive';

import LandscapeContext from './contexts/landscape-context';
import NavBar from './components/nav-bar';
import SideBar from './components/side-bar';
import DeveloperCard from './components/developer-card';
import PokedexSelector from './components/pokedex-selector';
import PokedexSquare from './components/pokedex-square';
import ProjectDetails from './components/project-details';
import BlockRain from './components/block-rain';

import { projects } from './projects';
import { ProjectName } from './types/project';
import { Experience } from './types/experience';

const MainContainer: FC<{ landscape: boolean }> = styled.div(({ landscape }) => ({
  position: 'absolute',
  left: landscape ? '72rem' : '12rem',
  top: landscape ? '42rem' : '47rem',
  width: landscape ? 'calc(10 * 40rem + 20rem)' : 'auto',
  display: 'grid',
  gridTemplateColumns: landscape ? '1fr 20rem 120rem' : '1fr',
  gridTemplateRows: landscape ? '1fr' : '200rem 35rem 120rem',
}));

const App = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectName | ''>('');
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const landscape = useMediaQuery({ minAspectRatio: '1/1' });

  // Clicking the site title returns to the plain Developer Card.
  const goHome = () => {
    setSelectedProject('');
    setSelectedExperience(null);
  };

  return (
    <LandscapeContext.Provider value={landscape}>
      <BlockRain />
      <header>
        <NavBar onClick={goHome} />
      </header>
      <main>
        <MainContainer landscape={landscape}>
          {selectedProject !== '' ? (
            <ProjectDetails project={projects[selectedProject]} />
          ) : (
            <DeveloperCard selected={selectedExperience} setSelected={setSelectedExperience} />
          )}

          <div />

          <PokedexSelector>
            {Object.values(projects).map((project) => (
              <div
                key={project.name}
                onClick={() => {
                  setSelectedProject(selectedProject === project.name ? '' : project.name);
                  setSelectedExperience(null);
                }}
              >
                <PokedexSquare
                  project={project}
                  selected={selectedProject === project.name}
                />
              </div>
            ))}
          </PokedexSelector>
        </MainContainer>
        {landscape && <SideBar />}
      </main>
    </LandscapeContext.Provider>
  );
};

export default App;
