/**
 * AboutPage — Application info, author, license, consulting services.
 */

import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  Mail, Shield, BookOpen, Users, Award,
  Briefcase, Globe, ExternalLink,
  Rocket, ArrowRight, Handshake,
  MessageCircle,
} from 'lucide-react';
import { Card, Button, Badge, Breadcrumb, DismissibleInfo, IntroRichText } from '@/shared/ui';
import { PageHeader } from '@/shared/ui/PageHeader';
import { APP_VERSION } from '@/shared/lib/version';
import { BRAND } from '@/shared/lib/brand';
import { UpdateNotification } from '@/shared/ui/UpdateChecker';
import { Changelog } from './Changelog';

export function AboutPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Breadcrumb — single-item trail auto-hides (canonical top block). */}
      <Breadcrumb items={[{ label: t('nav.about', { defaultValue: 'About' }) }]} />

      {/* Canonical header row — sr-only title for AT; the module name + icon
          live in the top app bar. About keeps its brand identity block below. */}
      <PageHeader srTitle={t('nav.about', { defaultValue: 'About' })} />

      {/* Canonical module intro — pain-named, copy from MODULE_INTRO_COPY. */}
      <DismissibleInfo
        storageKey="about"
        title={t('about.intro_title', {
          defaultValue: 'Know what you are running and why',
        })}
        more={
          t('about.intro_more', { defaultValue: '' })
            ? <IntroRichText text={t('about.intro_more')} />
            : undefined
        }
        links={[
          { label: t('nav.modules', { defaultValue: 'Modules' }), onClick: () => navigate('/modules') },
          { label: t('nav.settings', { defaultValue: 'Settings' }), onClick: () => navigate('/settings') },
        ]}
      >
        {t('about.intro_body', {
          defaultValue:
            'Shows your installed version, recent release notes, and product information for WIDESTATE OS by Kalman Labs. Use it to confirm what build you are on before reporting an issue or planning an upgrade.',
        })}
      </DismissibleInfo>

      {/* Header — two columns on wide screens: identity on the left,
          update-availability notification on the right so users can
          spot a new release at a glance. */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-6 items-center">

        {/* ── Left column — project identity (left-aligned on wide) ── */}
        <div className="text-center lg:text-left">
          <a
            href={`${BRAND.siteUrl}?utm_source=app&utm_medium=about`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-content-secondary hover:text-content-primary transition-colors mb-4"
          >
            <Globe size={13} />
            {BRAND.siteUrl.replace('https://', '')}
            <ExternalLink size={11} />
          </a>
          <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-content-tertiary">
              {t('about.by_kalman', { defaultValue: 'by Kalman Labs' })}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-content-primary tracking-tight">{BRAND.product}</h1>
          <p className="mt-2 text-base text-content-secondary">
            {t('about.tagline', { defaultValue: 'The operating system for real estate development' })}
          </p>
          <div className="mt-3 flex items-center justify-center lg:justify-start gap-3 text-sm text-content-tertiary">
            <span className="font-mono">v{APP_VERSION}</span>
            <span>&middot;</span>
            <span>2026</span>
          </div>
        </div>

        {/* ── Right column — update notification + recent releases ──
            UpdateNotification renders its own card; the recent-releases
            mini-list lives below it so the right column visually matches
            the left identity block's height on wide screens. */}
        <div className="flex flex-col gap-3">
          <UpdateNotification forceShow hideDismiss />

          {/* Recent releases — last 3 published versions with date so
              users can see the cadence at a glance without scrolling
              into the Changelog further down. */}
          <div className="rounded-xl border border-border-light bg-surface-secondary/40 px-4 py-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-2xs font-semibold uppercase tracking-wider text-content-tertiary">
                {t('about.header_recent_label', { defaultValue: 'Recent releases' })}
              </p>
              <a
                href="#changelog"
                className="text-2xs text-oe-blue hover:underline"
                onClick={(e) => {
                  e.preventDefault();
                  const changelog = document.querySelector('[data-changelog-anchor]');
                  if (changelog) changelog.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                {t('about.header_recent_more', { defaultValue: 'View all →' })}
              </a>
            </div>
            <ul className="space-y-1.5">
              {[
                { v: '3.12.0', date: '2026-05-20', note: t('about.recent_3_12_0', { defaultValue: 'Wave 5/6/7 pro-grade - BOQ + Cost Intel + Clash A4 + Files CDE' }) },
                { v: '3.11.0', date: '2026-05-20', note: t('about.recent_3_11_0', { defaultValue: 'Wave 3/4 modules · Validation@Import · X84 export · /about redesign' }) },
                { v: '3.10.0', date: '2026-05-19', note: t('about.recent_3_10_0', { defaultValue: '/files CDE-grade wave · Clash collab/metadata · match polish' }) },
              ].map(r => (
                <li key={r.v} className="flex items-start gap-2 text-2xs leading-snug">
                  <span className="shrink-0 inline-flex items-center rounded-md bg-oe-blue/10 text-oe-blue font-mono font-semibold px-1.5 py-0.5">
                    v{r.v}
                  </span>
                  <span className="shrink-0 font-mono text-content-quaternary">{r.date}</span>
                  <span className="min-w-0 flex-1 truncate text-content-secondary" title={r.note}>
                    {r.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Two-card band: Platform Capabilities + Community.
          Each is its own Card so they visually read as separate blocks; both
          carry h-full + flex-col so the row stretches to the tallest sibling
          and the inside content fills the matched height. */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">

      {/* ── Card 1: Platform Capabilities ── */}
      <Card className="animate-card-in h-full flex flex-col" style={{ animationDelay: '50ms' }}>
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-4">
            <Award size={18} className="text-amber-500" />
            <h2 className="text-lg font-semibold text-content-primary">
              {t('about.platform_title', { defaultValue: 'Platform Capabilities' })}
            </h2>
          </div>
          {/* Stats — one row on wide screens (6 tiles × 1 row) so the card
              stays compact and lines up vertically with the right-hand
              Community card. Smaller tile padding + value font keep the
              shorter tile readable at narrower widths. */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {[
              { value: '55K+', label: t('about.stat_costs', { defaultValue: 'Cost Items (CWICR)' }) },
              { value: '24', label: t('about.stat_langs', { defaultValue: 'Languages' }) },
              { value: '48', label: t('about.stat_regions', { defaultValue: 'Regional Databases' }) },
              { value: '6', label: t('about.stat_cad_formats', { defaultValue: 'CAD/BIM formats supported' }) },
              { value: '100+', label: t('about.stat_modules', { defaultValue: 'Backend modules' }) },
              { value: '12', label: t('about.stat_sections', { defaultValue: 'Menu sections' }) },
            ].map((s, i) => (
              <div key={i} className="text-center rounded-xl bg-surface-secondary/50 px-2 py-3">
                <div className="text-xl font-bold text-content-primary leading-none">{s.value}</div>
                <div className="text-2xs text-content-tertiary mt-1.5 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="mt-auto pt-4 text-sm text-content-secondary leading-relaxed">
            {t('about.platform_desc', { defaultValue: 'WIDESTATE OS covers the full real estate development workflow - sales, BOQ editing, 4D scheduling, 5D cost modeling, AI-assisted estimation, CAD/BIM quantity takeoff, procurement, tendering, and reporting. India-ready with INR, CPWD, and GST-aware reporting.' })}
          </p>
        </div>
      </Card>

      {/* ── Card 2: Support — Kalman Labs contact channels. */}
      <Card className="animate-card-in h-full flex flex-col" style={{ animationDelay: '75ms' }}>
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-start gap-3 mb-4">
            <Mail size={20} strokeWidth={1.75} className="shrink-0 mt-0.5 text-content-secondary" />
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-content-primary">
                {t('about.support_card_title', { defaultValue: 'Support & feedback' })}
              </h3>
              <p className="text-xs text-content-secondary mt-1 leading-relaxed">
                {t('about.support_card_desc', {
                  defaultValue:
                    'Questions, feature requests, and issue reports go directly to the Kalman Labs team.',
                })}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={`mailto:${BRAND.supportEmail}`}
              className="group flex items-center gap-3 rounded-lg border border-border-light bg-surface-primary px-3.5 py-3 hover:border-border hover:bg-surface-secondary transition-all"
            >
              <span className="shrink-0 h-10 w-10 rounded-lg bg-surface-secondary flex items-center justify-center">
                <Mail size={18} className="text-content-secondary" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-content-primary leading-tight">
                  {t('about.support_email', { defaultValue: 'Email support' })}
                </p>
                <p className="text-xs text-content-tertiary mt-0.5">{BRAND.supportEmail}</p>
              </div>
            </a>
            <a
              href={BRAND.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-lg border border-border-light bg-surface-primary px-3.5 py-3 hover:border-border hover:bg-surface-secondary transition-all"
            >
              <span className="shrink-0 h-10 w-10 rounded-lg bg-surface-secondary flex items-center justify-center">
                <MessageCircle size={18} className="text-content-secondary" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-content-primary leading-tight">
                  {t('about.support_portal', { defaultValue: 'Contact portal' })}
                </p>
                <p className="text-xs text-content-tertiary mt-0.5 leading-snug">
                  {t('about.support_portal_desc', { defaultValue: 'Structured requests with attachments and environment details.' })}
                </p>
              </div>
              <ExternalLink size={13} className="text-content-quaternary shrink-0" />
            </a>
          </div>

          <p className="mt-auto pt-4 text-[11px] text-content-tertiary text-center">
            {t('about.community_cta', {
              defaultValue: 'Have a feature idea or workflow we have not covered? We read every message.',
            })}
          </p>
        </div>
      </Card>

      </div>
      {/* /Two-card band */}

      {/* About the product — Kalman Labs narrative + quick links. */}
      <Card className="animate-card-in" style={{ animationDelay: '150ms' }}>
        <div className="p-6 grid grid-cols-1 lg:grid-cols-5 gap-x-8 gap-y-6">
          <div className="lg:col-span-3">
            <div className="mb-5 flex items-center gap-2">
              <BookOpen size={18} className="text-content-secondary" />
              <h2 className="text-lg font-semibold text-content-primary">
                {t('about.story_title', { defaultValue: 'About the product' })}
              </h2>
            </div>
            <p className="mb-5 text-sm text-content-secondary">
              {t('about.story_subtitle', { defaultValue: 'Why WIDESTATE OS exists and where it is heading.' })}
            </p>
            <div className="space-y-3 text-sm text-content-secondary leading-relaxed">
              <p>
                {t('about.product_bio_p1', {
                  defaultValue:
                    'WIDESTATE OS is the operating system for real estate development — a unified workspace where sales, estimation, procurement, cost control, and handover stay connected instead of scattered across spreadsheets and disconnected tools.',
                })}
              </p>
              <p>
                {t('about.product_bio_p2', {
                  defaultValue:
                    'Built by Kalman Labs for Indian developers and builders, it ships with native INR, CPWD, and GST-aware reporting, executive dashboards, and modular capabilities you can enable per team.',
                })}
              </p>
              <blockquote className="my-4 rounded-r-lg border-l-4 border-border bg-surface-secondary py-3 px-4 text-[15px] text-content-primary leading-relaxed">
                {t('about.product_bio_p3', {
                  defaultValue:
                    'Your data runs on your infrastructure. Postgres, automated backups, audit trails, and granular roles keep every project under your control.',
                })}
              </blockquote>
            </div>
            <div className="mt-5 flex items-center gap-3 border-t border-border-light pt-4">
              <div className="h-12 w-12 shrink-0 rounded-xl bg-content-primary text-content-inverse flex items-center justify-center text-sm font-bold">
                KL
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-content-primary leading-tight">{BRAND.company}</h3>
                <p className="text-xs text-content-tertiary font-medium mt-0.5">
                  {t('about.product_maker', { defaultValue: 'Maker of WIDESTATE OS' })}
                </p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-2 lg:border-l lg:border-border-light lg:pl-8 flex flex-col h-full">
            <div className="mb-5 flex items-center gap-2">
              <Globe size={16} className="text-content-secondary" />
              <h3 className="text-sm font-semibold text-content-primary">
                {t('about.product_links_title', { defaultValue: 'Product resources' })}
              </h3>
            </div>
            <ul className="space-y-2.5">
              {[
                { href: BRAND.docsUrl, label: t('nav.docs', { defaultValue: 'Documentation' }), desc: t('about.docs_desc', { defaultValue: 'Installation guides, feature overview, and API reference' }) },
                { href: BRAND.contactUrl, label: t('about.contact_us', { defaultValue: 'Contact Us' }), desc: t('about.support_portal_desc', { defaultValue: 'Structured requests with attachments and environment details.' }) },
                { href: `mailto:${BRAND.supportEmail}`, label: t('about.support_email', { defaultValue: 'Email support' }), desc: BRAND.supportEmail },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="group flex items-start gap-3 rounded-lg border border-border-light bg-surface-secondary/40 px-3.5 py-3.5 hover:border-border hover:bg-surface-secondary transition-all"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-content-primary leading-tight">{item.label}</p>
                      <p className="text-[11px] text-content-tertiary mt-0.5 leading-snug">{item.desc}</p>
                    </div>
                    <ArrowRight size={14} className="mt-1 shrink-0 text-content-quaternary group-hover:translate-x-0.5 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Card>

      {/* Professional services — implementation, training, and consulting. */}
      <Card>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-2">
            <Briefcase size={18} className="text-oe-blue" />
            <h2 className="text-lg font-semibold text-content-primary">
              {t('about.services_title', { defaultValue: 'Consulting & Professional Services' })}
            </h2>
          </div>
          <p className="text-sm text-content-secondary leading-relaxed mb-5 max-w-3xl">
            {t('about.services_desc_v2', { defaultValue: 'Need a custom deployment, team training, or expert help on estimation and BIM workflows? Kalman Labs offers three engagement shapes — pick what fits and we scope from there.' })}
          </p>

          {/* Three numbered service cards — Build · Workshops · Consulting */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                num: '01',
                icon: Rocket,
                title: t('about.svc_build_title', { defaultValue: 'Custom Build' }),
                tagline: t('about.svc_build_tagline', { defaultValue: 'FROM 4 WEEKS' }),
                desc: t('about.svc_build_desc', { defaultValue: 'Discovery → workshop → modules picked → built → deployed on your infrastructure.' }),
                bullets: [
                  t('about.svc_build_b1', { defaultValue: '4–12 weeks engagement' }),
                  t('about.svc_build_b2', { defaultValue: 'Enterprise license & SLA' }),
                  t('about.svc_build_b3', { defaultValue: '30 days post-launch support' }),
                ],
              },
              {
                num: '02',
                icon: Users,
                title: t('about.svc_workshop_title', { defaultValue: 'Workshops' }),
                tagline: t('about.svc_workshop_tagline', { defaultValue: '1–3 DAYS · ON-SITE OR REMOTE' }),
                desc: t('about.svc_workshop_desc', { defaultValue: 'Hands-on sessions: estimating, BIM-to-BOQ, AI takeoff, GAEB pipelines. Recorded for your team library.' }),
                bullets: [
                  t('about.svc_workshop_b1', { defaultValue: 'Up to 12 participants' }),
                  t('about.svc_workshop_b2', { defaultValue: 'Tailored agenda + exercises' }),
                  t('about.svc_workshop_b3', { defaultValue: 'Slides + recordings retained by client' }),
                ],
              },
              {
                num: '03',
                icon: Briefcase,
                title: t('about.svc_consulting_title', { defaultValue: 'Consulting' }),
                tagline: t('about.svc_consulting_tagline', { defaultValue: 'BY THE DAY · OR RETAINER' }),
                desc: t('about.svc_consulting_desc', { defaultValue: 'Standards mapping, cost-DB strategy, pipeline architecture, code review.' }),
                bullets: [
                  t('about.svc_consulting_b1', { defaultValue: 'Async review option' }),
                  t('about.svc_consulting_b2', { defaultValue: 'Outcome document + recommendations' }),
                  t('about.svc_consulting_b3', { defaultValue: 'Rollover into custom build' }),
                ],
              },
            ].map(svc => (
              <div
                key={svc.num}
                className="group relative flex flex-col rounded-2xl border border-border-light bg-surface-secondary/30 p-5 hover:border-oe-blue/40 hover:bg-oe-blue/[0.025] hover:shadow-sm transition-all"
              >
                {/* Numbered badge — Build 01 / Workshops 02 / Consulting 03 */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-oe-blue/10 text-oe-blue font-mono text-sm font-bold ring-1 ring-oe-blue/20">
                    {svc.num}
                  </span>
                  <svc.icon size={18} className="text-content-tertiary group-hover:text-oe-blue transition-colors" />
                </div>

                <h3 className="text-base font-bold text-content-primary mb-0.5">{svc.title}</h3>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-oe-blue mb-3">
                  {svc.tagline}
                </p>
                <p className="text-xs text-content-secondary leading-relaxed mb-4">
                  {svc.desc}
                </p>

                <ul className="mt-auto space-y-1.5">
                  {svc.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-content-secondary">
                      <ArrowRight size={11} className="mt-1 shrink-0 text-oe-blue" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Trusted-by chip list — public client engagements from the site */}
          <div className="mt-6 pt-5 border-t border-border-light">
            <p className="mb-3 text-2xs font-semibold uppercase tracking-wider text-content-tertiary">
              {t('about.svc_trusted_label', { defaultValue: 'Selected engagements' })}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                'Drees & Sommer',
                'Lindner Group',
                'OTWB',
                'ShapeMaker',
                'Bauindustrie Bayern',
                'TUM',
                'BIM Cluster BW',
                'BIM DAY GENF',
                'Herbert Gruppe',
              ].map(name => (
                <span
                  key={name}
                  className="inline-flex items-center rounded-md border border-border-light bg-surface-primary px-2.5 py-1 text-xs text-content-secondary"
                >
                  {name}
                </span>
              ))}
              <span className="inline-flex items-center rounded-md border border-border-light bg-surface-secondary/40 px-2.5 py-1 text-xs text-content-tertiary italic">
                {t('about.svc_trusted_more', { defaultValue: '+ engagements under NDA' })}
              </span>
            </div>
          </div>

          {/* CTA row — primary contact button (case-studies link removed per
              user request 2026-05-20). */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href={BRAND.contactUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="md" icon={<Mail size={15} />}>
                {t('about.contact_us', { defaultValue: 'Contact Us' })}
              </Button>
            </a>
          </div>
        </div>
      </Card>

      {/* Documentation block — moved down next to License (2-col reference band). */}

      {/* Support the Project — compact 2-col layout so the section doesn't
          stretch endlessly on wide screens. Hero+actions on the left, the
          "Your support enables" backlog list on the right. */}
      <Card
        padding="none"
        className="animate-card-in overflow-hidden"
        style={{ animationDelay: '250ms' }}
      >
        <div className="relative">
          {/* Richer gradient — same vibe, now contained inside a tighter card. */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.10] via-orange-500/[0.06] to-rose-500/[0.10]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(251,191,36,0.12),transparent_50%),radial-gradient(circle_at_90%_100%,rgba(244,63,94,0.12),transparent_55%)]" />

          <div className="relative p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* ── Left column — hero + 3 stacked action cards ── */}
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 dark:bg-white/5 shadow-sm ring-1 ring-black/[0.04] dark:ring-white/[0.06]">
                  <Handshake size={18} className="text-oe-blue" />
                </div>
                <h2 className="text-xl font-bold tracking-tight text-content-primary">
                  {t('about.support_title', { defaultValue: 'Work with Kalman Labs' })}
                </h2>
              </div>
              <p className="text-sm text-content-secondary leading-relaxed mb-5">
                {t('about.support_desc_short', { defaultValue: 'Enterprise deployment, custom modules, training, and dedicated support for WIDESTATE OS.' })}
              </p>

              <div className="space-y-2">
                <a
                  href={`mailto:${BRAND.supportEmail}`}
                  className="group flex items-center gap-3 rounded-lg border border-border-light bg-surface-primary/80 backdrop-blur-sm px-3.5 py-3 hover:border-border hover:bg-surface-secondary transition-colors"
                >
                  <Mail size={22} className="shrink-0 text-content-secondary" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-content-primary leading-tight">
                      {t('about.support_email', { defaultValue: 'Email support' })}
                    </p>
                    <p className="text-2xs text-content-tertiary leading-snug mt-0.5">{BRAND.supportEmail}</p>
                  </div>
                  <ArrowRight size={14} className="shrink-0 text-content-quaternary group-hover:translate-x-0.5 transition-all" />
                </a>

                <a
                  href={BRAND.contactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-lg border border-border-light bg-surface-primary/80 backdrop-blur-sm px-3.5 py-3 hover:border-border hover:bg-surface-secondary transition-colors"
                >
                  <Handshake size={22} className="shrink-0 text-content-secondary" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-content-primary leading-tight">
                      {t('about.support_consulting', { defaultValue: 'Enterprise & consulting' })}
                    </p>
                    <p className="text-2xs text-content-tertiary leading-snug mt-0.5">
                      {t('about.support_consulting_desc', { defaultValue: 'Custom features, deployment, integrations, and team training.' })}
                    </p>
                  </div>
                  <ArrowRight size={14} className="shrink-0 text-content-quaternary group-hover:translate-x-0.5 transition-all" />
                </a>

                <a
                  href={BRAND.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-lg border border-border-light bg-surface-primary/80 backdrop-blur-sm px-3.5 py-3 hover:border-border hover:bg-surface-secondary transition-colors"
                >
                  <BookOpen size={22} className="shrink-0 text-content-secondary" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-content-primary leading-tight">
                      {t('about.docs_open', { defaultValue: 'Documentation' })}
                    </p>
                    <p className="text-2xs text-content-tertiary leading-snug mt-0.5">
                      {t('about.docs_desc', { defaultValue: 'Installation guides, feature overview, and API reference' })}
                    </p>
                  </div>
                  <ArrowRight size={14} className="shrink-0 text-content-quaternary group-hover:translate-x-0.5 transition-all" />
                </a>
              </div>
            </div>
            {/* /Left column */}

            {/* ── Right column — KPI tiles + what your support enables ──
                Two stat tiles on top mirror the visual weight of the left
                column's hero block, so the two halves match height on wide
                screens without leaving a gap below the bullets. ── */}
            <div className="lg:border-l lg:border-border-light/60 dark:lg:border-white/[0.08] lg:pl-6 flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-wider text-content-tertiary mb-3 flex items-center gap-1.5">
                <Rocket size={12} className="text-oe-blue" />
                {t('about.support_impact_label', { defaultValue: 'Impact so far' })}
              </p>
              <div className="grid grid-cols-2 gap-2.5 mb-4">
                {[
                  { value: '24', label: t('about.support_kpi_langs', { defaultValue: 'Languages translated' }) },
                  { value: '48', label: t('about.support_kpi_regions', { defaultValue: 'Regional cost packs' }) },
                  { value: '100+', label: t('about.support_kpi_modules', { defaultValue: 'Backend modules' }) },
                  { value: '55K+', label: t('about.support_kpi_cwicr', { defaultValue: 'CWICR positions' }) },
                ].map((kpi, i) => (
                  <div key={i} className="rounded-lg bg-surface-primary/60 backdrop-blur-sm border border-border-light px-3 py-2.5">
                    <div className="text-lg font-bold text-content-primary leading-tight">{kpi.value}</div>
                    <div className="text-2xs text-content-tertiary mt-0.5 leading-snug">{kpi.label}</div>
                  </div>
                ))}
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-content-tertiary mb-3 flex items-center gap-1.5">
                <ArrowRight size={12} className="text-oe-blue" />
                {t('about.support_enables', { defaultValue: 'Platform includes:' })}
              </p>
              <ul className="space-y-1.5">
                {[
                  t('about.support_e1', { defaultValue: 'New regional cost databases (CWICR)' }),
                  t('about.support_e2', { defaultValue: 'AI estimation improvements' }),
                  t('about.support_e3', { defaultValue: 'More CAD/BIM format support' }),
                  t('about.support_e4', { defaultValue: 'Better PDF takeoff tools' }),
                  t('about.support_e5', { defaultValue: 'Mobile app development' }),
                  t('about.support_e6', { defaultValue: 'Onboarding workshops and documentation' }),
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-content-secondary">
                    <ArrowRight size={11} className="mt-1 shrink-0 text-oe-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* /Right column */}
          </div>
        </div>
      </Card>

      {/* Reference band — Documentation + deployment side-by-side. */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">

        {/* Documentation — same h-full + flex-col + mt-auto pattern as License so
            both cards land their CTA button on the same baseline. The body is
            enriched with a "Popular topics" 2x3 mini-grid to fill the column
            instead of leaving whitespace below the 4 high-level bullets. */}
        <Card className="animate-card-in h-full flex flex-col" style={{ animationDelay: '240ms' }}>
          <div className="p-6 flex flex-col flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-oe-blue-subtle">
                <BookOpen size={20} className="text-oe-blue" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-semibold text-content-primary">
                  {t('about.docs_title', { defaultValue: 'Documentation' })}
                </h2>
                <p className="text-xs text-content-tertiary">
                  {t('about.docs_desc', { defaultValue: 'Installation guides, feature overview, API reference, and tutorials' })}
                </p>
              </div>
            </div>
            <ul className="space-y-1.5 text-xs text-content-secondary mb-4">
              {[
                t('about.docs_b1', { defaultValue: 'Installation & deployment guides (Docker, VPS, Kubernetes)' }),
                t('about.docs_b2', { defaultValue: 'Feature walkthroughs - BOQ editor, BIM viewer, takeoff' }),
                t('about.docs_b3', { defaultValue: 'OpenAPI reference for all 100+ backend modules' }),
                t('about.docs_b4', { defaultValue: 'Module SDK - write your own plugin' }),
              ].map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <ArrowRight size={11} className="mt-1 shrink-0 text-oe-blue" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {/* Popular documentation topics — link to product docs portal. */}
            <p className="mb-2 text-2xs font-semibold uppercase tracking-wider text-content-tertiary">
              {t('about.docs_popular_label', { defaultValue: 'Popular topics' })}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { href: BRAND.docsUrl, label: t('about.docs_pop_quickstart', { defaultValue: 'Quick start - Docker compose' }) },
                { href: BRAND.docsUrl, label: t('about.docs_pop_bim', { defaultValue: 'Import BIM (RVT/IFC) → BOQ' }) },
                { href: BRAND.docsUrl, label: t('about.docs_pop_gaeb', { defaultValue: 'GAEB X83/X84 import & export' }) },
                { href: BRAND.docsUrl, label: t('about.docs_pop_takeoff', { defaultValue: 'PDF takeoff with annotations' }) },
                { href: BRAND.docsUrl, label: t('about.docs_pop_sdk', { defaultValue: 'Module SDK · write a plugin' }) },
                { href: BRAND.docsUrl, label: t('about.docs_pop_deploy', { defaultValue: 'VPS deployment guide' }) },
              ].map(topic => (
                <a
                  key={topic.href}
                  href={topic.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-lg border border-border-light bg-surface-secondary/40 px-3 py-2 hover:border-oe-blue/40 hover:bg-oe-blue/[0.04] transition-all"
                >
                  <span className="text-2xs text-content-secondary group-hover:text-content-primary leading-snug">
                    {topic.label}
                  </span>
                  <ArrowRight size={11} className="shrink-0 text-content-quaternary group-hover:text-oe-blue group-hover:translate-x-0.5 transition-all" />
                </a>
              ))}
            </div>

            <div className="mt-auto pt-4">
              <a href={BRAND.docsUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="primary" size="md" icon={<BookOpen size={15} />}>
                  {t('about.docs_open', { defaultValue: 'Open Docs' })}
                </Button>
              </a>
            </div>
          </div>
        </Card>

        {/* Deployment — enterprise data ownership and support. */}
        <Card className="animate-card-in h-full flex flex-col" style={{ animationDelay: '260ms' }}>
          <div className="p-6 flex flex-col flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-secondary">
                <Shield size={20} className="text-content-secondary" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-semibold text-content-primary">
                  {t('about.deployment_title', { defaultValue: 'Your deployment' })}
                </h2>
                <p className="text-xs text-content-tertiary">
                  {t('about.deployment_subtitle', { defaultValue: 'Enterprise control · Kalman Labs' })}
                </p>
              </div>
            </div>
            <p className="text-sm text-content-secondary leading-relaxed mb-4">
              {t('about.deployment_desc', {
                defaultValue:
                  'WIDESTATE OS runs on your infrastructure. Your project data stays under your control with Postgres, automated backups, audit trails, and granular roles.',
              })}
            </p>

            <ul className="space-y-2 text-xs text-content-secondary leading-snug mb-4">
              {[
                t('about.deployment_b1', { defaultValue: 'Self-hosted on your cloud or private network' }),
                t('about.deployment_b2', { defaultValue: 'Full data ownership and export at any time' }),
                t('about.deployment_b3', { defaultValue: 'Role-based access across teams and projects' }),
                t('about.deployment_b4', { defaultValue: 'Enterprise support and SLA options from Kalman Labs' }),
              ].map((b, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="mt-1 inline-block h-1 w-1 rounded-full bg-content-primary shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 mb-4">
              <Badge variant="success" size="sm">{t('about.license_badge_selfhost', { defaultValue: 'Self-hosted' })}</Badge>
              <Badge variant="success" size="sm">{t('about.license_badge_nolockin', { defaultValue: 'No vendor lock-in' })}</Badge>
              <Badge variant="blue" size="sm">{BRAND.company}</Badge>
            </div>

            <div className="mt-auto pt-3 border-t border-border-light">
              <p className="text-xs text-content-secondary mb-2">
                {t('about.license_commercial_short', { defaultValue: 'Need an enterprise SLA, custom modules, or deployment assistance?' })}
              </p>
              <a href={BRAND.contactUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" size="md" icon={<Shield size={15} />}>
                  {t('about.license_commercial_cta', { defaultValue: 'Contact Kalman Labs' })}
                </Button>
              </a>
            </div>
          </div>
        </Card>

      </div>

      {/* Changelog — anchored so the header's "View all" jump target lands
          on the section heading instead of mid-scroll. */}
      <Card>
        <div className="p-6" data-changelog-anchor>
          <Changelog />
        </div>
      </Card>

      {/* Credits */}
      <div className="text-center py-4 text-xs text-content-quaternary">
        <p>
          {t('about.built_by', { defaultValue: 'Made by Kalman Labs' })}
          {' · '}
          <a href={BRAND.siteUrl} target="_blank" rel="noopener noreferrer" className="hover:text-content-secondary transition-colors">
            {BRAND.siteUrl.replace('https://', '')}
          </a>
        </p>
        <p className="mt-1">&copy; 2026 {BRAND.company}. All rights reserved.</p>
      </div>
    </div>
  );
}
