import React from 'react';

import evocloudMark from '../../assets/evocloud/evocloud-mark.svg';

// Sail is the brand mark drawn on the empty application list and the not
// found page: EvoCloud's shield, which carries its own colours. It is an svg,
// so it can also be placed inside another svg with x, y, width and height.
export const Sail = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 25.51 32" aria-hidden="true">
    <image href={evocloudMark} width="25.51" height="32" />
  </svg>
);
