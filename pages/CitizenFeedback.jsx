import React, { useState } from "react";
import { Button, Card, CardBody, CardHeader, Chip, Select, SelectItem } from "@heroui/react";
import { NavLink } from "react-router-dom";

export default function CitizenFeedback() {
    const [language, setLanguage] = useState("en");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      {/* PublicHero */}
      <Card className="border border-[var(--color-border)] bg-[var(--color-surface)]">
      <CardBody className="p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text)]">Submit feedback with anonymity protections</h2>
      <p className="text-sm text-[var(--color-text)]/80">Tell us about your experience. We use privacy-preserving mechanisms and a public ledger to track commitments to resolution.</p>
      <div className="flex flex-wrap gap-2">
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Anonymity</Chip>
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Public ledger</Chip>
      </div>
      <div className="flex gap-3 pt-2">
      <NavLink to="/citizen-feedback/submit">
      <Button radius="full" className="bg-[var(--color-primary)] text-[var(--color-text)]">Start submission</Button>
      </NavLink>
      <NavLink to="/citizen-feedback/withdraw">
      <Button radius="full" variant="bordered" className="border-[var(--color-border)] text-[var(--color-text)]">Withdraw</Button>
      </NavLink>
      </div>
      </div>
      <div className="space-y-4">
      {/* LanguageSelectorBar */}
      <Select label="Language" selectedKeys={language ? [language] : []} onSelectionChange={(keys) => setLanguage(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)]" }}>
      <SelectItem key="en">English</SelectItem>
      <SelectItem key="fr">Français</SelectItem>
      <SelectItem key="ar">العربية</SelectItem>
      <SelectItem key="zh">中文</SelectItem>
      </Select>
      {/* PrivacyNote */}
      <Card className="bg-[var(--color-background)]/40 border border-[var(--color-border)]">
      <CardBody className="p-4">
      <p className="text-xs text-[var(--color-text)]/80">We do not collect personal identifiers. A token will be generated so you can track status or withdraw at any time.</p>
      </CardBody>
      </Card>
      </div>
      </CardBody>
      </Card>
      </section>

      </div>
    </div>
  );
}
