import React, { useState } from "react";
import { Button, Card, CardBody, CardHeader, Chip, Tab, Tabs } from "@heroui/react";

export default function GovernanceLegal() {
    const [govTab, setGovTab] = useState("overview");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      {/* GovernanceNav */}
      <Tabs selectedKey={govTab} onSelectionChange={setGovTab} classNames={{ tabList: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-1", tab: "rounded-lg text-[var(--color-text)]", cursor: "bg-[var(--color-primary)]" }}>
      <Tab key="overview" title={<span className="text-[var(--color-text)]">Overview</span>} />
      <Tab key="ethics" title={<span className="text-[var(--color-text)]">Ethics Board</span>} />
      <Tab key="legal" title={<span className="text-[var(--color-text)]">Legal Mapping</span>} />
      <Tab key="safeguards" title={<span className="text-[var(--color-text)]">Safeguards</span>} />
      </Tabs>

      {/* SafeguardsOverview */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="px-5 py-4">
      <h3 className="text-sm font-semibold text-[var(--color-text)]">Safeguards overview</h3>
      </CardHeader>
      <CardBody className="px-5 pb-6 space-y-3">
      <div className="flex items-center justify-between">
      <p className="text-sm text-[var(--color-text)]">Standing Ethics Board</p>
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Active</Chip>
      </div>
      <div className="flex items-center justify-between">
      <p className="text-sm text-[var(--color-text)]">Immutable ledger of commitments</p>
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Public</Chip>
      </div>
      <div className="flex items-center justify-between">
      <p className="text-sm text-[var(--color-text)]">Independent re-measurements</p>
      <Chip className="rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]">Quarterly</Chip>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
