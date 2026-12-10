import { Fragment } from 'react';
import { SHIPPING_RETURNS_POLICY, RETURNS_EMAIL } from '../data/policy';
// Renders the policy verbatim; the returns email becomes a mailto link.
function withEmailLink(text: string) {
  const parts = text.split(RETURNS_EMAIL);
  return parts.map((part, i) => <Fragment key={i}>
      {part}
      {i < parts.length - 1 && <a href={`mailto:${RETURNS_EMAIL}`} className="underline hover:text-black">{RETURNS_EMAIL}</a>}
    </Fragment>);
}
export function PolicyText({ headingClassName, paragraphClassName, sectionClassName, as: Heading = 'h4' }: {
  headingClassName?: string;
  paragraphClassName?: string;
  sectionClassName?: string;
  as?: 'h2' | 'h3' | 'h4';
}) {
  return <>
      {SHIPPING_RETURNS_POLICY.map(section => <div key={section.heading} className={sectionClassName}>
          <Heading className={headingClassName}>{section.heading}</Heading>
          {section.paragraphs.map((p, i) => <p key={i} className={paragraphClassName}>{withEmailLink(p)}</p>)}
        </div>)}
    </>;
}
