import {Redirect} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {PageMetadata} from '@docusaurus/theme-common';

// The home page only redirects to the Welcome page, but it is also the URL people
// share: give it a description for search results and link previews.
export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <>
      <PageMetadata description={siteConfig.tagline} />
      <Redirect to="/docs/intro" />
    </>
  );
}
