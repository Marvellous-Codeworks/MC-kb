import React from 'react';
import Heading from '@theme-original/Heading';

// Page titles (h1) get the main site's yellow highlighter. The mark is a background
// on an inline span, so it follows the text when a long title wraps.
export default function HeadingWrapper({as, children, ...props}) {
  if (as !== 'h1') {
    return (
      <Heading as={as} {...props}>
        {children}
      </Heading>
    );
  }
  return (
    <Heading as={as} {...props}>
      <span className="sketch-highlight">{children}</span>
    </Heading>
  );
}
