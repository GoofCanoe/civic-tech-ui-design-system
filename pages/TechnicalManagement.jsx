import React, { useState } from "react";
import { Button, Card, CardBody, CardHeader, Chip, Input, Slider, Switch, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function TechnicalManagement() {
    const [retention, setRetention] = useState("90");
    const [anon, setAnon] = useState(60);
    const [ledger, setLedger] = useState(true);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <>
      {/* AgentRegistry */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] md:col-span-2">
      <CardHeader className="px-5 py-4 flex items-center justify-between">
      <h3 className="text-sm font-semibold text-[var(--color-text)]">Agent registry</h3>
      <div className="flex gap-2">
      <Button size="sm" radius="lg" className="bg-[var(--color-primary)] text-[var(--color-text)]">Register</Button>
      <Button size="sm" radius="lg" variant="bordered" className="border-[var(--color-border)] text-[var(--color-text)]">Disable</Button>
      </div>
      </CardHeader>
      <CardBody className="px-5 pb-5">
      <Table aria-label="Agents" className="bg-[var(--color-surface)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">AGENT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">MODEL</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      </TableHeader>
      <TableBody>
      {[
      {id: 1, a: 'IngestionBot', m: 'MCP-3', s: 'Active'},
      {id: 2, a: 'ScoringBot', m: 'MCP-3', s: 'Active'},
      {id: 3, a: 'RedTeamBot', m: 'MCP-3', s: 'Paused'}
      ].map((row) => (
      <TableRow key={row.id}>
      <TableCell className="text-[var(--color-text)]">{row.a}</TableCell>
      <TableCell className="text-[var(--color-text)]">{row.m}</TableCell>
      <TableCell className="text-[var(--color-text)]"><Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">{row.s}</Chip></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>

      {/* ArchitectureOverview */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="px-5 py-4">
      <h3 className="text-sm font-semibold text-[var(--color-text)]">Architecture overview</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5">
      <p className="text-sm text-[var(--color-text)]/80">MCP-first design with clear contracts between ingestion, extraction, scoring, and red-team modules. All calls are logged to an audit trail.</p>
      </CardBody>
      </Card>

      {/* PrivacyComplianceSettings */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="px-5 py-4">
      <h3 className="text-sm font-semibold text-[var(--color-text)]">Privacy & compliance</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5 space-y-4">
      <Input labelPlacement="outside" label={<span className="text-[var(--color-text)] text-sm">Data retention (days)</span>} value={retention} onValueChange={setRetention} variant="bordered" radius="lg" classNames={{ inputWrapper: "bg-[var(--color-surface)] border-[var(--color-border)]", input: "text-[var(--color-text)]" }} />
      <div>
      <p className="text-xs text-[var(--color-text)]/80 mb-2">Anonymization strength</p>
      <Slider aria-label="Anonymization" value={anon} onChange={setAnon} className="text-[var(--color-text)]" />
      </div>
      <div className="flex items-center justify-between">
      <p className="text-sm text-[var(--color-text)]">Enable public ledger publishing</p>
      <Switch isSelected={ledger} onValueChange={setLedger} />
      </div>
      <div className="flex justify-end gap-2">
      <Button radius="lg" variant="bordered" className="border-[var(--color-border)] text-[var(--color-text)]">Reset</Button>
      <Button radius="lg" className="bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
      </div>
      </CardBody>
      </Card>

      {/* AuditLogsPanel */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] md:col-span-2">
      <CardHeader className="px-5 py-4">
      <h3 className="text-sm font-semibold text-[var(--color-text)]">Audit logs</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5">
      <Table aria-label="Audit logs" className="bg-[var(--color-surface)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TIME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTOR</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTION</TableColumn>
      </TableHeader>
      <TableBody>
      {[
      {id: 1, t: '08:41', a: 'IngestionBot', c: 'Uploaded document #433'},
      {id: 2, t: '09:05', a: 'ScoringBot', c: 'Recomputed score for PA-117'},
      {id: 3, t: '10:12', a: 'Admin', c: 'Updated retention policy'}
      ].map((row) => (
      <TableRow key={row.id}>
      <TableCell className="text-[var(--color-text)]">{row.t}</TableCell>
      <TableCell className="text-[var(--color-text)]">{row.a}</TableCell>
      <TableCell className="text-[var(--color-text)]">{row.c}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
