import React, { useState } from "react";
import { Button, Card, CardBody, CardHeader, Chip, Input, Progress, Select, SelectItem, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs, Tooltip } from "@heroui/react";

export default function PolicyAnalysis() {
    const [activeTab, setActiveTab] = useState("overview");
    const [query, setQuery] = useState("");
    const [domain, setDomain] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      {/* AnalysisModuleNav */}
      <div className="flex flex-col gap-4">
      <Tabs selectedKey={activeTab} onSelectionChange={setActiveTab} classNames={{
      tabList: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-1",
      tab: "rounded-lg text-[var(--color-text)]",
      cursor: "bg-[var(--color-primary)]",
      tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
      }}>
      <Tab key="overview" title={<span className="text-[var(--color-text)]">Overview</span>} />
      <Tab key="ingestion" title={<span className="text-[var(--color-text)]">Ingestion</span>} />
      <Tab key="extraction" title={<span className="text-[var(--color-text)]">Extraction</span>} />
      <Tab key="scoring" title={<span className="text-[var(--color-text)]">Scoring</span>} />
      <Tab key="redteam" title={<span className="text-[var(--color-text)]">Red-Team</span>} />
      </Tabs>

      {/* FiltersBar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
      <Input value={query} onValueChange={setQuery} placeholder="Search analysis runs" variant="bordered" radius="lg" classNames={{ inputWrapper: "bg-[var(--color-surface)] border-[var(--color-border)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Select label="Domain" selectedKeys={domain ? [domain] : []} onSelectionChange={(keys) => setDomain(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)]" }}>
      <SelectItem key="ola">OLA</SelectItem>
      <SelectItem key="trc">TRC</SelectItem>
      <SelectItem key="aca">ACA</SelectItem>
      </Select>
      <div className="flex items-center gap-2">
      <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Live</Chip>
      <Chip className="rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]">Has evidence</Chip>
      </div>
      <div className="flex items-center gap-2 justify-end">
      <Button onPress={() => setQuery("")} radius="lg" variant="bordered" className="border-[var(--color-border)] text-[var(--color-text)]">Clear</Button>
      <Button radius="lg" className="bg-[var(--color-primary)] text-[var(--color-text)]">Apply</Button>
      </div>
      </div>
      </div>
      </section>
  <>
  {/* AnalysisRunsTable */}
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] md:col-span-2">
  <CardHeader className="px-5 py-4 flex items-center justify-between">
  <h3 className="text-sm font-semibold text-[var(--color-text)]">Analysis runs</h3>
  <div className="flex items-center gap-2">
  <Tooltip content={<span className="text-xs text-[var(--color-text)]">Export table</span>}>
  <Button size="sm" variant="bordered" radius="lg" className="border-[var(--color-border)] text-[var(--color-text)]">Export</Button>
  </Tooltip>
  </div>
  </CardHeader>
  <CardBody className="px-5 pb-5">
  <Table aria-label="Analysis runs table" className="bg-[var(--color-surface)]">
  <TableHeader>
  <TableColumn className="text-[var(--color-text)]">RUN</TableColumn>
  <TableColumn className="text-[var(--color-text)]">DOMAIN</TableColumn>
  <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
  <TableColumn className="text-[var(--color-text)]">SCORE</TableColumn>
  <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
  </TableHeader>
  <TableBody>
  {[1,2,3,4,5].map((id) => (
  <TableRow key={id} className="hover:bg-[var(--color-background)]/10">
  <TableCell className="text-[var(--color-text)]">PA-{id.toString().padStart(3,'0')}</TableCell>
  <TableCell className="text-[var(--color-text)]">{id % 3 === 0 ? 'ACA' : id % 2 === 0 ? 'TRC' : 'OLA'}</TableCell>
  <TableCell className="text-[var(--color-text)]">
  <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Complete</Chip>
  </TableCell>
  <TableCell className="text-[var(--color-text)]">{70 + id}%</TableCell>
  <TableCell className="text-[var(--color-text)]">
  <div className="flex gap-2">
  <Button size="sm" radius="lg" className="bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button>
  <Button size="sm" radius="lg" variant="bordered" className="border-[var(--color-border)] text-[var(--color-text)]">Export</Button>
  </div>
  </TableCell>
  </TableRow>
  ))}
  </TableBody>
  </Table>
  <div className="flex justify-end gap-2 mt-4">
  <Button size="sm" variant="bordered" radius="lg" className="border-[var(--color-border)] text-[var(--color-text)]">Prev</Button>
  <Button size="sm" radius="lg" className="bg-[var(--color-primary)] text-[var(--color-text)]">Next</Button>
  </div>
  </CardBody>
  </Card>

  {/* ScoreAtAGlance */}
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="px-5 py-4">
  <h3 className="text-sm font-semibold text-[var(--color-text)]">Scores at a glance</h3>
  </CardHeader>
  <CardBody className="px-5 pb-5 space-y-5">
  <div>
  <p className="text-xs text-[var(--color-text)]/80 mb-2">Average Alignment</p>
  <Progress aria-label="Avg alignment" value={76} classNames={{ indicator: "bg-[var(--color-primary)]", track: "bg-[var(--color-border)]" }} />
  </div>
  <div>
  <p className="text-xs text-[var(--color-text)]/80 mb-2">Average CIS</p>
  <Progress aria-label="Avg CIS" value={63} classNames={{ indicator: "bg-[var(--color-secondary)]", track: "bg-[var(--color-border)]" }} />
  </div>
  <div className="flex gap-2">
  <Chip className="rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]">Since last week</Chip>
  </div>
  </CardBody>
  </Card>
  </>
      </div>
    </div>
  );
}
