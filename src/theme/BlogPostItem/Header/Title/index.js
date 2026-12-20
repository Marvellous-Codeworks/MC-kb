import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';

// Ejected from the classic theme to add the yellow highlighter to a post's title on
// its own page, like the doc titles (see src/theme/Heading). Sizes are in custom.css.
export default function BlogPostItemHeaderTitle({className}) {
  const {metadata, isBlogPostPage} = useBlogPost();
  const {permalink, title} = metadata;
  const TitleHeading = isBlogPostPage ? 'h1' : 'h2';
  return (
    <TitleHeading className={clsx('blog-post-title', className)}>
      {isBlogPostPage ? (
        <span className="sketch-highlight">{title}</span>
      ) : (
        <Link to={permalink}>{title}</Link>
      )}
    </TitleHeading>
  );
}
