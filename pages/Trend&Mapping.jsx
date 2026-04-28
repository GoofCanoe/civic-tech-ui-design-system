import React, { useState } from "react";
import { Button, Card, CardBody, CardHeader, Chip, Input, Progress, Select, SelectItem, Tab, Tabs, Tooltip } from "@heroui/react";

export default function TrendAndMapping() {
    const [roleTab, setRoleTab] = useState("minister");
    const [trendQuery, setTrendQuery] = useState("");
    const [trendDomain, setTrendDomain] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      {/* RoleDashboardSwitch */}
      <Tabs selectedKey={roleTab} onSelectionChange={setRoleTab} classNames={{ tabList: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-1", tab: "rounded-lg text-[var(--color-text)]", cursor: "bg-[var(--color-primary)]" }}>
      <Tab key="minister" title={<span className="text-[var(--color-text)]">Minister</span>} />
      <Tab key="dm" title={<span className="text-[var(--color-text)]">Deputy Minister</span>} />
      <Tab key="analyst" title={<span className="text-[var(--color-text)]">Analyst</span>} />
      <Tab key="public" title={<span className="text-[var(--color-text)]">Public</span>} />
      </Tabs>

      {/* CrossDomainCompare */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="px-5 py-4 flex items-center justify-between">
      <h3 className="text-sm font-semibold text-[var(--color-text)]">Cross-domain comparison</h3>
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Quarterly</Chip>
      </CardHeader>
      <CardBody className="px-5 pb-5 grid grid-cols-1 md:grid-cols-3 gap-5">
      <div>
      <p className="text-xs text-[var(--color-text)]/80 mb-2">OLA</p>
      <Progress aria-label="OLA" value={72} classNames={{ indicator: "bg-[var(--color-primary)]", track: "bg-[var(--color-border)]" }} />
      </div>
      <div>
      <p className="text-xs text-[var(--color-text)]/80 mb-2">TRC</p>
      <Progress aria-label="TRC" value={66} classNames={{ indicator: "bg-[var(--color-secondary)]", track: "bg-[var(--color-border)]" }} />
      </div>
      <div>
      <p className="text-xs text-[var(--color-text)]/80 mb-2">ACA</p>
      <Progress aria-label="ACA" value={74} classNames={{ indicator: "bg-[var(--color-accent)]", track: "bg-[var(--color-border)]" }} />
      </div>
      </CardBody>
      </Card>

      {/* FiltersAndControls */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
      <Input value={trendQuery} onValueChange={setTrendQuery} placeholder="Filter by keyword" variant="bordered" radius="lg" classNames={{ inputWrapper: "bg-[var(--color-surface)] border-[var(--color-border)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Select label="Domain" selectedKeys={trendDomain ? [trendDomain] : []} onSelectionChange={(keys) => setTrendDomain(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)]" }}>
      <SelectItem key="ola">OLA</SelectItem>
      <SelectItem key="trc">TRC</SelectItem>
      <SelectItem key="aca">ACA</SelectItem>
      </Select>
      <div className="flex items-center gap-2">
      <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Signals</Chip>
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Scores</Chip>
      </div>
      <div className="flex items-center gap-2 justify-end">
      <Button onPress={() => { setTrendQuery(""); setTrendDomain(""); }} radius="lg" variant="bordered" className="border-[var(--color-border)] text-[var(--color-text)]">Reset</Button>
      <Button radius="lg" className="bg-[var(--color-primary)] text-[var(--color-text)]">Apply</Button>
      </div>
      </div>
      </section>
  <section className="w-full">
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="px-5 py-4 flex items-center justify-between">
  <h3 className="text-sm font-semibold text-[var(--color-text)]">Explainability links</h3>
  <Tooltip content={<span className="text-xs text-[var(--color-text)]">Download data dictionary</span>}>
  <Button size="sm" radius="lg" variant="bordered" className="border-[var(--color-border)] text-[var(--color-text)]">Data dictionary</Button>
  </Tooltip>
  </CardHeader>
  <CardBody className="px-5 pb-5 space-y-3">
  {[
  {title: "North Star Metrics methodology", action: "Open"},
  {title: "Signal weighting & aggregation", action: "Open"},
  {title: "Bias audit summary", action: "Open"}
  ].map((row, i) => (
  <div key={i} className="flex items-center justify-between gap-3">
  <p className="text-sm text-[var(--color-text)]">{row.title}</p>
  <Button size="sm" radius="lg" className="bg-[var(--color-primary)] text-[var(--color-text)]">{row.action}</Button>
  </div>
  ))}
  </CardBody>
  </Card>
  </section>
      </div>
    </div>
  );
}
