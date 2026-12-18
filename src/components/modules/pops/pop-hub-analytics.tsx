import Link from "next/link";
import type { PopHubAnalytics } from "@/lib/pops/attendance-queries";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface PopHubAnalyticsProps {
  analytics: PopHubAnalytics;
}

export function PopHubAnalyticsPanel({ analytics }: PopHubAnalyticsProps) {
  return (
    <section className="space-y-6">
      <h2 className="text-lg font-semibold">Indicadores de atendimento</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total de atendimentos" value={analytics.totalAttendances} />
        <StatCard label="Em andamento" value={analytics.inProgress} />
        <StatCard label="Concluidos" value={analytics.completed} />
        <StatCard label="Arquivados" value={analytics.archived} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Atendimentos por area</CardTitle>
          </CardHeader>
          <CardContent>
            {analytics.byArea.length === 0 ? (
              <p className="text-sm text-muted-foreground">Sem dados ainda.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Area</TableHead>
                    <TableHead className="text-right">Atendimentos</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {analytics.byArea.map((row) => (
                    <TableRow key={row.slug}>
                      <TableCell>
                        <Link
                          href={`/dashboard/pops/${row.slug}`}
                          className="hover:underline"
                        >
                          {row.name}
                        </Link>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {row.count}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Procedimentos mais utilizados</CardTitle>
          </CardHeader>
          <CardContent>
            {analytics.topProcedures.length === 0 ? (
              <p className="text-sm text-muted-foreground">Sem dados ainda.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Procedimento</TableHead>
                    <TableHead className="text-right">Usos</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {analytics.topProcedures.map((row) => (
                    <TableRow key={row.popId}>
                      <TableCell>
                        <Link
                          href={`/dashboard/pops/${row.areaSlug}`}
                          className="hover:underline"
                        >
                          {row.title}
                        </Link>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {row.count}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <CardContent className="space-y-1 p-5">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-3xl font-semibold tabular-nums">{value}</p>
      </CardContent>
    </Card>
  );
}