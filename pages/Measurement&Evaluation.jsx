import React from "react";
import { Button, Card, CardBody, CardHeader, Chip, Progress, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function MeasurementAndEvaluation() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <>
  {/* NorthStarMetrics */}
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="px-5 py-4">
  <h3 className="text-sm font-semibold text-[var(--color-text)]">North Star metrics</h3>
  </CardHeader>
  <CardBody className="px-5 pb-5 space-y-4">
  <div>
  <p className="text-xs text-[var(--color-text)]/80 mb-2">Citizen satisfaction</p>
  <Progress aria-label="Citizen satisfaction" value={68} classNames={{ indicator: "bg-[var(--color-primary)]", track: "bg-[var(--color-border)]" }} />
  </div>
  <div>
  <p className="text-xs text-[var(--color-text)]/80 mb-2">Equity of service</p>
  <Progress aria-label="Equity of service" value={61} classNames={{ indicator: "bg-[var(--color-secondary)]", track: "bg-[var(--color-border)]" }} />
  </div>
  </CardBody>
  </Card>

  {/* PreRegisteredHypotheses */}
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)]">
  <CardHeader className="px-5 py-4 flex items-center justify-between">
  <h3 className="text-sm font-semibold text-[var(--color-text)]">Pre-registered hypotheses</h3>
  <Button size="sm" radius="lg" variant="bordered" className="border-[var(--color-border)] text-[var(--color-text)]">Export</Button>
  </CardHeader>
  <CardBody className="px-5 pb-5">
  <Table aria-label="Hypotheses" className="bg-[var(--color-surface)]">
  <TableHeader>
  <TableColumn className="text-[var(--color-text)]">ID</TableColumn>
  <TableColumn className="text-[var(--color-text)]">HYPOTHESIS</TableColumn>
  <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
  </TableHeader>
  <TableBody>
  {[
  {id: 'H-101', h: 'Reducing wait times increases satisfaction', s: 'Under test'},
  {id: 'H-102', h: 'Transparent routing reduces escalations', s: 'Supported'}
  ].map((row) => (
  <TableRow key={row.id}>
  <TableCell className="text-[var(--color-text)]">{row.id}</TableCell>
  <TableCell className="text-[var(--color-text)]">{row.h}</TableCell>
  <TableCell className="text-[var(--color-text)]">{row.s}</TableCell>
  </TableRow>
  ))}
  </TableBody>
  </Table>
  </CardBody>
  </Card>

  {/* AntiMetrics */}
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] md:col-span-2">
  <CardHeader className="px-5 py-4">
  <h3 className="text-sm font-semibold text-[var(--color-text)]">Anti-metrics</h3>
  </CardHeader>
  <CardBody className="px-5 pb-5">
  <p className="text-sm text-[var(--color-text)]/80">We monitor adverse effects and regressions, ensuring no group is left worse off by any intervention.</p>
  </CardBody>
  </Card>
  </>
      </div>
    </div>
  );
}
