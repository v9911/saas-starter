# Release readiness checklist

The starter landing page is a foundation, not a production SaaS application. Before shipping a product built on it, review the applicable items below.

## Application and UX

- [ ] Every route has a meaningful title and description.
- [ ] Navigation and form controls work with keyboard only.
- [ ] Loading, empty, error, and success states are explicit.
- [ ] Responsive behavior is reviewed on narrow and wide viewports.
- [ ] Reduced-motion preference is respected where animation exists.

## Security and data

- [ ] Authentication and authorization are enforced server-side.
- [ ] Secrets are stored in the deployment environment, not source control.
- [ ] Public environment variables contain no private credentials.
- [ ] Input validation, request limits, and rate limits are appropriate.
- [ ] Personal data retention, deletion, and logging are reviewed.
- [ ] Database migrations and backup/restore procedures are tested.

## External integrations

- [ ] Billing webhook signatures are verified and events are idempotent.
- [ ] Email provider failures are observable and recoverable.
- [ ] Provider timeouts and retry behavior are bounded.
- [ ] Sandbox and production credentials are clearly separated.

## Delivery and operations

- [ ] Lint and production build pass in CI.
- [ ] Dependency updates and vulnerability alerts are reviewed.
- [ ] Health checks, logs, and error monitoring are configured.
- [ ] Deployment and rollback steps are documented.
- [ ] Product-specific terms, privacy notice, and support contact are present.

Only mark an item complete after the corresponding capability exists and has been verified.
