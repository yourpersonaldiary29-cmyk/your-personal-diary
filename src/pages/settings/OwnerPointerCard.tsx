/**
 * The pointer card of the Settings page, for the hosted server's owner only (isOwnerUser; design A.7, decision I.4):
 * since app version 1.3.0 his cards - "E-mail for password reset", "Website", "Domain" and "Server" - are on the
 * "Owner settings" page. The card stands where the Mail card stood (after Remote access, before Security), so that he
 * finds the way there where the cards used to be: an h2 "Owner settings" (JAWS heading navigation), one sentence and
 * "Open Owner settings". A signpost only: it reads nothing from the server.
 */
import { Card } from '@/components/ui/Card';
import { LinkButton } from '@/components/ui/LinkButton';
import { PATHS } from '@/constants/routes';
import { OWT } from './ownerTexts';

export function OwnerPointerCard() {
  return (
    <Card title={OWT.title}>
      <div className="stack-sm">
        <p>{OWT.pointerText}</p>
        <div>
          <LinkButton to={PATHS.ownerSettings}>{OWT.pointerOpen}</LinkButton>
        </div>
      </div>
    </Card>
  );
}
