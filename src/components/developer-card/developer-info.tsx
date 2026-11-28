import React, { FC } from 'react';
import { RowGroup, Row } from './styled';

const DeveloperInfo: FC<{small?: boolean}> = (({ small = false }) => (
  <>
    <RowGroup>
      <Row small={small} light>
        <span>Name</span>
        <span>Anubhav Dutta</span>
      </Row>
    </RowGroup>
    <RowGroup>
      <Row small={small} light>
        <span>University</span>
        <span>USYD</span>
      </Row>
      <Row small={small} light>
        <span>Degree</span>
        <span>Software Engineering</span>
      </Row>
    </RowGroup>
    <RowGroup>
      <Row small={small} light>
        <span>Favourite Video Game</span>
        <span>{'Elden Ring >:D'}</span>
      </Row>
    </RowGroup>
  </>
));

export default DeveloperInfo;
