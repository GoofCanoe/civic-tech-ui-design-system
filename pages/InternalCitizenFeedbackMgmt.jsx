import React, { useState } from "react";
import { Button, Card, CardBody, CardHeader, Chip, Tab, Tabs } from "@heroui/react";

export default function InternalCitizenFeedbackMgmt() {
    const [icfmTab, setIcfmTab] = useState("submissions");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      {/* ICFMNav */}
      <Tabs selectedKey={icfmTab} onSelectionChange={setIcfmTab} classNames={{ tabList: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-1", tab: "rounded-lg text-[var(--color-text)]", cursor: "bg-[var(--color-primary)]" }}>
      <Tab key="submissions" title={<span className="text-[var(--color-text)]">Submissions</span>} />
      <Tab key="manage" title={<span className="text-[var(--color-text)]">Manage</span>} />
      <Tab key="reports" title={<span className="text-[var(--color-text)]">Reports</span>} />
      </Tabs>

      {/* ModeratorSummary */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="px-5 py-4">
      <h3 className="text-sm font-semibold text-[var(--color-text)]">Moderator summary</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-4 rounded-xl border border-[var(--color-border)]">
      <p className="text-xs text-[var(--color-text)]/70">New submissions</p>
      <p className="text-xl font-bold text-[var(--color-text)]">38</p>
      </div>
      <div className="p-4 rounded-xl border border-[var(--color-border)]">
      <p className="text-xs text-[var(--color-text)]/70">Flagged for review</p>
      <p className="text-xl font-bold text-[var(--color-text)]">7</p>
      </div>
      <div className="p-4 rounded-xl border border-[var(--color-border)]">
      <p className="text-xs text-[var(--color-text)]/70">Average time to triage</p>
      <p className="text-xl font-bold text-[var(--color-text)]">3.2h</p>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
