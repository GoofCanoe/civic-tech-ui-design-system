import React from "react";
import { Button, Card, CardBody, CardHeader, Chip, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function FinancialModelAndBusinessCase() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <>
  {/* CostModel */}
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="px-5 py-4">
  <h3 className="text-sm font-semibold text-[var(--color-text)]">Cost model</h3>
  </CardHeader>
  <CardBody className="px-5 pb-5 space-y-3">
  <div className="flex items-center justify-between">
  <p className="text-sm text-[var(--color-text)]">Compute & storage</p>
  <Chip className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">$48k/yr</Chip>
  </div>
  <div className="flex items-center justify-between">
  <p className="text-sm text-[var(--color-text)]">Audit & re-measurement</p>
  <Chip className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">$32k/yr</Chip>
  </div>
  <div className="flex items-center justify-between">
  <p className="text-sm text-[var(--color-text)]">Operations</p>
  <Chip className="rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]">$20k/yr</Chip>
  </div>
  </CardBody>
  </Card>

  {/* ValueCase */}
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="px-5 py-4 flex items-center justify-between">
  <h3 className="text-sm font-semibold text-[var(--color-text)]">Value case</h3>
  <Button size="sm" radius="lg" className="bg-[var(--color-primary)] text-[var(--color-text)]">Download</Button>
  </CardHeader>
  <CardBody className="px-5 pb-5">
  <p className="text-sm text-[var(--color-text)]/80">Phase-2 delivers measurable improvements in service alignment and equity, with conservative ROI estimates based on avoided escalations and efficiency gains.</p>
  </CardBody>
  </Card>

  {/* FundingRoutes */}
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] md:col-span-2">
  <CardHeader className="px-5 py-4">
  <h3 className="text-sm font-semibold text-[var(--color-text)]">Funding routes</h3>
  </CardHeader>
  <CardBody className="px-5 pb-5">
  <Table aria-label="Funding routes" className="bg-[var(--color-surface)]">
  <TableHeader>
  <TableColumn className="text-[var(--color-text)]">ROUTE</TableColumn>
  <TableColumn className="text-[var(--color-text)]">DESCRIPTION</TableColumn>
  <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
  </TableHeader>
  <TableBody>
  {[
  {id: 1, r: 'OPEX', d: 'Operational budget allocation', s: 'Proposed'},
  {id: 2, r: 'CAPEX', d: 'Capital investment', s: 'Under review'},
  {id: 3, r: 'Grants', d: 'Inter-gov. innovation grant', s: 'Eligible'}
  ].map((row) => (
  <TableRow key={row.id}>
  <TableCell className="text-[var(--color-text)]">{row.r}</TableCell>
  <TableCell className="text-[var(--color-text)]">{row.d}</TableCell>
  <TableCell className="text-[var(--color-text)]">{row.s}</TableCell>
  </TableRow>
  ))}
  </TableBody>
  </Table>
  </CardBody>
  </Card>

  {/* FrugalityPledge */}
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] md:col-span-2">
  <CardHeader className="px-5 py-4">
  <h3 className="text-sm font-semibold text-[var(--color-text)]">Frugality pledge</h3>
  </CardHeader>
  <CardBody className="px-5 pb-5">
  <p className="text-sm text-[var(--color-text)]/80">We focus spending on measurement, transparency, and citizen outcomes. Vendor lock-in is avoided; open standards and auditing are prioritized.</p>
  </CardBody>
  </Card>
  </>
      </div>
    </div>
  );
}
