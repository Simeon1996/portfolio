import Link from 'next/link'
import { REVIEW_HREF, REVIEW_IS_EXTERNAL, REVIEW_OFFER, type Service } from '@/lib/services'

/**
 * End-of-post call to action. Points readers at the service that matches the
 * post (when there is one) and always offers the paid architecture review.
 */
export default function PostCTA({ service }: { service?: Service }) {
  const headline = service ? service.pitch : 'Planning something with AI? Get a second opinion first.'
  const body = service
    ? service.desc
    : 'Before you commit months to a plan, spend an hour on it with someone who has shipped this kind of system before.'
  const reviewLabel = `Book a ${REVIEW_OFFER.duration} review · ${REVIEW_OFFER.price}`
  const externalProps = REVIEW_IS_EXTERNAL ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <aside className="post-cta" aria-labelledby="post-cta-title">
      <div className="post-cta-eyebrow">Work with me</div>
      <h2 id="post-cta-title" className="post-cta-title">{headline}</h2>
      <p className="post-cta-body">{body}</p>
      <div className="post-cta-actions">
        <Link href={REVIEW_HREF} className="post-cta-primary" {...externalProps}>{reviewLabel}</Link>
        <Link href={service ? `/services#${service.slug}` : '/services'} className="post-cta-secondary">
          {service ? `See ${service.title} →` : 'See all services →'}
        </Link>
      </div>
      <p className="post-cta-fine">
        {`${REVIEW_OFFER.duration} call on your plan, codebase or stack, plus written next steps. Not ready to talk? `}
        <Link href="/#projects">See the work first.</Link>
      </p>
    </aside>
  )
}
