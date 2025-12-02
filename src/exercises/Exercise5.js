import React from 'react';
import Hoc from './Hoc';

const InnerComponent = (props) => (
  <h1>Welcome User !! {props.name}</h1>
);

export default Hoc(InnerComponent);
