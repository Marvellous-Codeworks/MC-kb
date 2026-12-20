import React from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';

// Same layout as the main site's footer (marvellouscode.works): the brand and the
// tagline on the left, the link columns on the right, the copyright under a rule.
export default function FooterLayout({style, links, logo, copyright}) {
  const {siteConfig} = useDocusaurusContext();
  const logoSrc = useBaseUrl('/img/MarvellousCodeworks_Logo.png');
  return (
    <footer
      className={clsx(ThemeClassNames.layout.footer.container, 'footer', {
        'footer--dark': style === 'dark',
      })}>
      <div className="container container-fluid">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__brand-name">
              <img src={logoSrc} alt="" width="16" height="16" />
              <span>{siteConfig.title}</span>
            </div>
            <p className="footer__tagline">{siteConfig.tagline}</p>
          </div>
          {links}
        </div>
        {(logo || copyright) && (
          <div className="footer__bottom">
            {logo && <div className="margin-bottom--sm">{logo}</div>}
            {copyright}
          </div>
        )}
      </div>
    </footer>
  );
}
