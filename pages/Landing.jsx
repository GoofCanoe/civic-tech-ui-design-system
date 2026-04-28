import React, { useState } from "react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Image, Progress, Tab, Tabs, Tooltip } from "@heroui/react";
import { NavLink } from "react-router-dom";

export default function Landing() {
    const [selectedTab, setSelectedTab] = useState("ola");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="relative overflow-hidden rounded-2xl">
      <Card className="border border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-md shadow-primary">
      <CardBody className="p-8 md:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      {/* Left: headline and actions */}
      <div className="space-y-5">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[var(--color-text)]">Transparent, auditable policy alignment for OLA • TRC • ACA</h1>
      <p className="text-sm md:text-base text-[var(--color-text)]/80 max-w-prose">Operationalize evidence, close feedback loops, and publish a verifiable trail from intent to measurable outcomes. Built for accountability, privacy by design, and multilingual access.</p>
      <div className="flex flex-wrap gap-2">
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Evidence-backed</Chip>
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Open provenance</Chip>
      <Chip className="rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]">WCAG AA+</Chip>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
      <NavLink to="/policy-analysis">
      <Button size="md" radius="full" className="bg-[var(--color-primary)] text-[var(--color-text)] font-semibold px-6 py-2 hover:opacity-90 transition-colors">
      Launch Policy Analysis
      <ArrowRightIcon className="w-5 h-5 ml-2 text-[var(--color-text)]" />
      </Button>
      </NavLink>
      <NavLink to="/citizen-feedback">
      <Button size="md" variant="bordered" radius="full" className="border-[var(--color-border)] text-[var(--color-text)] px-6 py-2 hover:bg-[var(--color-background)]/10">
      Submit Feedback
      </Button>
      </NavLink>
      </div>
      </div>

      {/* Right: tabs preview */}
      <div className="space-y-4">
      <Tabs selectedKey={selectedTab} onSelectionChange={setSelectedTab} classNames={{
      tabList: "bg-[var(--color-background)]/40 border border-[var(--color-border)] rounded-xl p-1",
      tab: "rounded-lg text-[var(--color-text)]",
      cursor: "bg-[var(--color-primary)] text-[var(--color-text)]",
      tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
      }}>
      <Tab key="ola" title="OLA">
      <div className="grid grid-cols-2 gap-3">
      <Image removeWrapper className="rounded-xl" src="https://pixabay.com/get/gad9f046b0709298777999c6d567439dce2783e04efa2d9c8d32b45d335bd42778ed4ec80ce7c2c99f75c6e710c44537ea88156d7be4d5b5b10ec53d86729a258_640.jpg" alt="Governance OLA" />
      <Image removeWrapper className="rounded-xl" src="https://pixabay.com/get/gdde161969c44c140064144673dd630ff2c0f6d659ad9ef01ec8f9432ee63452bfbc6220e63c6be3d8cb9d417cdd7b507_640.jpg" alt="Governance OLA 2" />
      </div>
      </Tab>
      <Tab key="trc" title="TRC">
      <div className="grid grid-cols-2 gap-3">
      <Image removeWrapper className="rounded-xl" src="https://pixabay.com/get/g5fe0854d9175f29e53cf5329d239ac8e05183434930d73c68ee93e05a4510237aa7435d1d89d111c2549b9789c89c940_640.jpg" alt="Governance TRC" />
      <Image removeWrapper className="rounded-xl" src="https://pixabay.com/get/g1e3fe0af9442692e1747500f544a32492683f4945db656436e560e238b8fa99bceea6a3685533c491af8f9dbaf4a5a77536b2e8010e046e708288237b7bd5cae_640.jpg" alt="Governance TRC 2" />
      </div>
      </Tab>
      <Tab key="aca" title="ACA">
      <div className="grid grid-cols-2 gap-3">
      <Image removeWrapper className="rounded-xl" src="https://pixabay.com/get/g94d3c4794b5aa2db4876c541dc07a5d558225ee4aa4ff855aa73ed5e3f3288d2d4ae47499ea81ef9796f3784583b4e0b8ec2554be400aecdb71dfea5bae3f531_640.jpg" alt="Governance ACA" />
      <Image removeWrapper className="rounded-xl" src="https://pixabay.com/get/g2ddbd6c855c693b88c097cb8e94662638d176c6f8ddcb0da9300106ef4faa113716a263e3b88e32d211fc9a4aa962f611738ace2462a2aed7f1731bab621b7f9_640.jpg" alt="Governance ACA 2" />
      </div>
      </Tab>
      </Tabs>
      <p className="text-xs text-[var(--color-text)]/70">Preview the domains we serve. Switch tabs to explore OLA, TRC, and ACA focus areas.</p>
      </div>
      </div>
      </CardBody>
      </Card>
      </section>

  <>
      {/* ScorePairOverview */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="flex justify-between items-center px-5 py-4">
      <h3 className="text-sm font-semibold text-[var(--color-text)]">Alignment & CIS at a glance</h3>
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Live</Chip>
      </CardHeader>
      <CardBody className="px-5 pb-5 space-y-4">
      <div>
      <p className="text-xs text-[var(--color-text)]/80 mb-2">Alignment</p>
      <Progress aria-label="Alignment score" value={78} classNames={{ indicator: "bg-[var(--color-primary)]", track: "bg-[var(--color-border)]" }} />
      </div>
      <div>
      <p className="text-xs text-[var(--color-text)]/80 mb-2">Confidence-in-Signal (CIS)</p>
      <Progress aria-label="CIS score" value={64} classNames={{ indicator: "bg-[var(--color-secondary)]", track: "bg-[var(--color-border)]" }} />
      </div>
      <div className="flex gap-2 pt-1">
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] text-[10px]">n=1,204</Chip>
      <Chip className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)] text-[10px]">updated 2m ago</Chip>
      </div>
      </CardBody>
      </Card>

      {/* EvidenceTraceSummary */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="flex justify-between items-center px-5 py-4">
      <h3 className="text-sm font-semibold text-[var(--color-text)]">Evidence trace</h3>
      <Tooltip content={<span className="text-xs text-[var(--color-text)]">View source documents</span>}>
      <Button size="sm" radius="full" className="bg-[var(--color-primary)] text-[var(--color-text)]">
      Open
      <ArrowRightIcon className="w-4 h-4 ml-1 text-[var(--color-text)]" />
      </Button>
      </Tooltip>
      </CardHeader>
      <CardBody className="px-5 pb-5 space-y-3">
      <p className="text-xs text-[var(--color-text)]/80">Traceable links from score to source. Every claim is backed by a citation and timestamp.</p>
      <ul className="list-disc pl-5 space-y-1">
      <li className="text-xs text-[var(--color-text)]/80">Cabinet submission 2024-17 • §3.2</li>
      <li className="text-xs text-[var(--color-text)]/80">Open data table: service wait-times (Q1 2026)</li>
      <li className="text-xs text-[var(--color-text)]/80">Audit memo: privacy threshold exceptions</li>
      </ul>
      </CardBody>
      </Card>

      {/* PrivacyAccessibilityStrip */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="px-5 py-6">
      <div className="flex flex-wrap items-center gap-3">
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Privacy by design</Chip>
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Immutable ledger</Chip>
      <Chip className="rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]">Accessible (AA+)</Chip>
      </div>
      <p className="text-xs text-[var(--color-text)]/70 mt-3">We minimize data retention and publish a public, append-only ledger of commitments and re-measurements.</p>
      </CardBody>
      </Card>
      </>

  <>
      {/* RoleQuickLinks */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] md:col-span-2">
      <CardHeader className="px-5 py-4">
      <h3 className="text-sm font-semibold text-[var(--color-text)]">Get started by role</h3>
      </CardHeader>
      <CardBody className="px-5 pb-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <NavLink to="/trend-mapping/minister-dashboard">
      <Button radius="lg" className="w-full justify-between bg-[var(--color-primary)]/10 text-[var(--color-text)] hover:bg-[var(--color-primary)]/15">
      Minister dashboard
      <Chip className="rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)] text-[10px]">KPI</Chip>
      </Button>
      </NavLink>
      <NavLink to="/trend-mapping/dm-dashboard">
      <Button radius="lg" className="w-full justify-between bg-[var(--color-secondary)]/10 text-[var(--color-text)] hover:bg-[var(--color-secondary)]/15">
      Deputy Minister
      <Chip className="rounded-full bg-[var(--color-secondary)]/20 text-[var(--color-secondary)] text-[10px]">Compare</Chip>
      </Button>
      </NavLink>
      <NavLink to="/trend-mapping/analyst-dashboard">
      <Button radius="lg" className="w-full justify-between bg-[var(--color-accent)]/10 text-[var(--color-text)] hover:bg-[var(--color-accent)]/15">
      Analyst
      <Chip className="rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)] text-[10px]">Signals</Chip>
      </Button>
      </NavLink>
      <NavLink to="/trend-mapping/public-dashboard">
      <Button radius="lg" className="w-full justify-between bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)] hover:bg-[var(--color-background)]/10">
      Public view
      <Chip className="rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)] text-[10px]">Open</Chip>
      </Button>
      </NavLink>
      </div>
      </CardBody>
      </Card>

      {/* RecentActivity */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="px-5 py-4">
      <h3 className="text-sm font-semibold text-[var(--color-text)]">Recent activity</h3>
      </CardHeader>
      <CardBody className="px-5 pb-6 space-y-3">
      <div className="flex items-start justify-between gap-3">
      <div>
      <p className="text-sm text-[var(--color-text)]">Analysis run completed</p>
      <p className="text-xs text-[var(--color-text)]/70">Policy Analysis • 2 minutes ago</p>
      </div>
      <ArrowRightIcon className="w-4 h-4 text-[var(--color-text)]/60" />
      </div>
      <div className="flex items-start justify-between gap-3">
      <div>
      <p className="text-sm text-[var(--color-text)]">2 escalations breached SLA</p>
      <p className="text-xs text-[var(--color-text)]/70">Escalation Monitor • 1 hour ago</p>
      </div>
      <ArrowRightIcon className="w-4 h-4 text-[var(--color-text)]/60" />
      </div>
      <div className="flex items-start justify-between gap-3">
      <div>
      <p className="text-sm text-[var(--color-text)]">Ledger export published</p>
      <p className="text-xs text-[var(--color-text)]/70">Immutable Commitment Ledger • Yesterday</p>
      </div>
      <ArrowRightIcon className="w-4 h-4 text-[var(--color-text)]/60" />
      </div>
      </CardBody>
      </Card>
      </>

      </div>
    </div>
  );
}
