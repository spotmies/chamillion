// The home page: the Chamillion landing page.
import { LandingContent } from './content';

export { metadata, viewport } from './content';
export const dynamic = 'force-static';

export default function LandingPage() {
  return <LandingContent />;
}
