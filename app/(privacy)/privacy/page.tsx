import { PrivacyContent } from '../content';

export { metadata, viewport } from '../content';
export const dynamic = 'force-static';

export default function PrivacyPage() {
  return <PrivacyContent />;
}
