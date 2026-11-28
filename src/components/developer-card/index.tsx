import React, { FC, useContext } from 'react';
import Badge from '../badge';
import { experiencesList } from '../../experiences';
import { Experience } from '../../types/experience';
import { displayDateRange } from '../../helpers/date';
import TechnologyType, { CourseChip } from '../technology-type';
import { TechnologyName } from '../../types/technology';
import LandscapeContext from '../../contexts/landscape-context';
import DeveloperInfo from './developer-info';
import {
  Card,
  ContentLayout,
  Title,
  Watermark,
  Avatar,
  Description,
  RowGroup,
  Row,
  BadgeRow,
  Badges,
} from './styled';

// Uni courses shown on the Developer Card. Each chip borrows the colours of one of
// the original language chips (colorsFrom); change it to recolour a chip.
const courses: {code: string, colorsFrom: TechnologyName}[] = [
  { code: 'BUSS1030', colorsFrom: 'c' },
  { code: 'DATA1001', colorsFrom: 'c++' },
  { code: 'INFO1110', colorsFrom: 'python' },
  { code: 'MATH1061', colorsFrom: 'java' },
  { code: 'DATA2001', colorsFrom: 'kotlin' },
  { code: 'ELEC1005', colorsFrom: 'html' },
  { code: 'ELEC1601', colorsFrom: 'css' },
  { code: 'INFO1113', colorsFrom: 'javascript' },
  { code: 'COMP2123', colorsFrom: 'typescript' },
  { code: 'ISYS2120', colorsFrom: 'react' },
  { code: 'SOFT2201', colorsFrom: 'vue' },
  { code: 'SOFT2412', colorsFrom: 'apps script' },
  { code: 'COMP2017', colorsFrom: 'sql' },
  { code: 'ISYS2110', colorsFrom: 'bash' },
  { code: 'SOFT3202', colorsFrom: 'haskell' },
  { code: 'COMP3027', colorsFrom: 'ocaml' },
];

const BADGE_SLOTS = 8;

// The selected badge lives in App so that clicking the site title can clear it.
const DeveloperCard: FC<{
  selected: Experience | null,
  setSelected: (experience: Experience | null) => void,
}> = ({ selected, setSelected }) => {
  const landscape = useContext(LandscapeContext);

  const toggle = (experience: Experience) => setSelected(selected?.id === experience.id ? null : experience);

  const badgeList = (
    <Badges>
      {experiencesList.map((experience, index) => (
        <div key={experience.id} onClick={() => toggle(experience)}>
          <Badge id={index + 1} experience={experience} selected={selected?.id === experience.id} />
        </div>
      ))}
      {Array(Math.max(0, BADGE_SLOTS - experiencesList.length)).fill(0).map((_, index) => (
        <Badge id={index + experiencesList.length + 1} key={`empty-${index}`} />
      ))}
    </Badges>
  );

  return (
    <Card backgroundColor={selected ? selected.color : 'var(--white)'} landscape={landscape}>
      {selected && <Watermark experience={selected} />}

      {landscape ? (
        <>
          <Avatar />

          {selected ? (
            <ContentLayout>
              <div>
                <Title>{selected.name}</Title>
                <RowGroup>
                  <Row>
                    <span>Role</span>
                    <span>{selected.role}</span>
                  </Row>
                  <Row>
                    <span>Time</span>
                    <span>{selected.dateLabel ?? displayDateRange(selected.startDate, selected.endDate)}</span>
                  </Row>
                </RowGroup>
                <RowGroup>
                  <Description>{selected.description}</Description>
                </RowGroup>
              </div>
              <div style={{ paddingTop: '95rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                  {selected.stack.map((technology) => (
                    <TechnologyType name={technology} small key={technology} />
                  ))}
                </div>
              </div>
            </ContentLayout>
          ) : (
            <>
              <Title light>Aspiring SWE</Title>
              <DeveloperInfo />
              <div style={{ display: 'flex', flexWrap: 'wrap', paddingLeft: '4rem' }}>
                {courses.map((course) => (
                  <CourseChip code={course.code} colorsFrom={course.colorsFrom} small key={course.code} />
                ))}
              </div>
            </>
          )}

          <div style={{ flexGrow: 1 }} />

          <BadgeRow>
            {badgeList}
          </BadgeRow>
        </>
      ) : (
        <>
          {selected ? (
            <>
              <Title small>{selected.name}</Title>
              <RowGroup>
                <Row small>
                  <span>Role</span>
                  <span>{selected.role}</span>
                </Row>
                <Row small>
                  <span>Time</span>
                  <span>{selected.dateLabel ?? displayDateRange(selected.startDate, selected.endDate)}</span>
                </Row>
              </RowGroup>
              <RowGroup>
                <Description small>{selected.description}</Description>
              </RowGroup>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                {selected.stack.map((technology) => (
                  <TechnologyType name={technology} small key={technology} />
                ))}
              </div>
            </>
          ) : (
            <>
              <Title small light>Aspiring SWE</Title>
              <DeveloperInfo />
              <div style={{ display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                transform: 'scale(0.83)',
                transformOrigin: 'top left',
                width: '120%',
              }}
              >
                {courses.map((course) => (
                  <CourseChip code={course.code} colorsFrom={course.colorsFrom} small key={course.code} />
                ))}
              </div>
            </>
          )}

          <div style={{ flexGrow: 1 }} />

          <BadgeRow>
            <div style={{ width: '90%', margin: 'auto' }}>
              {badgeList}
            </div>
          </BadgeRow>
        </>
      )}
    </Card>
  );
};

export default DeveloperCard;
