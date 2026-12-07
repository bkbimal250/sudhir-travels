import Link from 'next/link';
import { AlertTriangle, ChevronRight, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';

export interface PolicySectionItem {
  heading: string;
  body: string[];
}

interface ProvisionalPolicyLayoutProps {
  title: string;
  hindiTitle: string;
  eyebrow: string;
  summary: string;
  sections: PolicySectionItem[];
}

export function ProvisionalPolicyLayout({
  title,
  hindiTitle,
  eyebrow,
  summary,
  sections,
}: ProvisionalPolicyLayoutProps) {
  return (
    <Section spacing="default" surface="canvas">
      <Container width="narrow" className="space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-foreground hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="font-medium text-foreground">{title}</li>
          </ol>
        </nav>

        <div className="space-y-2 border-b border-border pb-6">
          <Heading variant="eyebrow" as="p">
            {eyebrow}
          </Heading>
          <Heading variant="h1" as="h1">
            {title}
          </Heading>
          <p className="font-devanagari text-sm sm:text-base text-secondary-accent dark:text-accent">
            {hindiTitle}
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {summary}
          </p>
        </div>

        {/* Mandatory Provisional Notice Banner */}
        <Card
          variant="subtle"
          padding="md"
          className="border-amber-600/35 bg-amber-50/70 dark:bg-amber-950/20 space-y-2"
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            Provisional Policy Draft — Pending Management Approval
          </p>
          <p className="text-xs sm:text-sm text-foreground leading-relaxed">
            This document contains <strong>provisional informational guidelines</strong> prepared
            for website clarity only and remains subject to formal approval and revision by{' '}
            <strong>{BRAND.name} ({BRAND.management} Management, {BRAND.headquarters.fullLocation})</strong>.
            No online booking, payment, or legally binding contract is executed through this
            website. Always request written confirmed terms from our Ranchi desk prior to
            confirming travel arrangements.
          </p>
        </Card>

        {/* Policy Sections */}
        <div className="space-y-6">
          {sections.map((section, idx) => (
            <Card key={section.heading} variant="elevated" padding="md" className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-semibold text-foreground">
                {idx + 1}. {section.heading}
              </h2>
              <div className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {section.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Direct Verification Footer Card */}
        <Card variant="subtle" padding="lg" className="space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Request Written Policy Clarification from {BRAND.management} Management
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {BRAND.name} · {BRAND.headquarters.fullLocation} · Phone &amp; WhatsApp:{' '}
              <span className="font-semibold text-foreground tabular-nums">
                {BRAND.contact.phoneDisplay}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="accent" size="sm">
              <a
                href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Confirm on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="sm">
              <a href={`tel:${BRAND.contact.phoneRaw}`} className="tabular-nums">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {BRAND.contact.phoneDisplay}
              </a>
            </Button>
            <Button asChild variant="subtle" size="sm">
              <Link href="/contact">Contact Desk</Link>
            </Button>
          </div>
        </Card>
      </Container>
    </Section>
  );
}
