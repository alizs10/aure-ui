import { useState } from "react";
import { Archive } from "lucide-react";
import {
    Avatar,
    Badge,
    Button,
    DataTable,
    Table,
    TableBody,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
    toast,
    type DataTableColumn,
} from "../../../src";
import { SectionCard, SubGroup } from "../components/SectionCard";
import type { PlaygroundTranslations } from "../i18n";

interface DemoMember {
    id: string;
    name: string;
    role: string;
    status: "Active" | "Pending" | "Idle";
    isLead: boolean;
    commits: number;
    joinedAt: string;
}

const DEMO_MEMBERS: DemoMember[] = [
    { id: "1", name: "Ada Lovelace", role: "Principal Architect", status: "Active", isLead: true, commits: 412, joinedAt: "2023-01-12" },
    { id: "2", name: "Grace Hopper", role: "Compiler Lead", status: "Active", isLead: true, commits: 389, joinedAt: "2023-03-04" },
    { id: "3", name: "Alan Turing", role: "Systems Researcher", status: "Pending", isLead: false, commits: 275, joinedAt: "2023-06-19" },
    { id: "4", name: "Margaret Hamilton", role: "Flight Software", status: "Active", isLead: true, commits: 518, joinedAt: "2022-11-28" },
    { id: "5", name: "Linus Torvalds", role: "Kernel Maintainer", status: "Active", isLead: true, commits: 640, joinedAt: "2022-09-01" },
    { id: "6", name: "Ken Thompson", role: "Unix Engineer", status: "Idle", isLead: false, commits: 194, joinedAt: "2024-02-10" },
    { id: "7", name: "Barbara Liskov", role: "Distributed Systems", status: "Active", isLead: false, commits: 302, joinedAt: "2023-08-22" },
    { id: "8", name: "Donald Knuth", role: "Algorithms Lead", status: "Pending", isLead: true, commits: 221, joinedAt: "2024-01-15" },
];

export function TableSection({ t }: { t: PlaygroundTranslations }) {
    const [tableLoading, setTableLoading] = useState(false);
    const [tableEmpty, setTableEmpty] = useState(false);
    const [tableDetached, setTableDetached] = useState(false);

    const statusLabel = (status: DemoMember["status"]) => {
        if (status === "Active") return t.table.statusActive;
        if (status === "Pending") return t.table.statusPending;
        return t.table.statusIdle;
    };

    const memberColumns: DataTableColumn<DemoMember>[] = [
        {
            id: "name",
            header: t.table.colMember,
            accessorKey: "name",
            sortable: true,
            cell: (row) => (
                <div className="flex items-center gap-2.5">
                    <Avatar size="xs" alt={row.name} />
                    <span className="font-medium">{row.name}</span>
                </div>
            ),
        },
        {
            id: "role",
            header: t.table.colRole,
            accessorKey: "role",
            sortable: true,
            cell: (row) => (
                <span className="text-muted-foreground">{row.role}</span>
            ),
        },
        {
            id: "status",
            header: t.table.colStatus,
            accessorKey: "status",
            sortable: true,
            cell: (row) => (
                <Badge
                    size="xs"
                    withDot
                    variant={
                        row.status === "Active"
                            ? "success"
                            : row.status === "Pending"
                              ? "warning"
                              : "secondary"
                    }
                >
                    {statusLabel(row.status)}
                </Badge>
            ),
        },
        {
            id: "commits",
            header: t.table.colCommits,
            accessorKey: "commits",
            sortable: true,
            align: "end",
            numeric: true,
        },
    ];

    return (
        <SectionCard
            id="table"
            title={t.table.title}
            description={t.table.description}
            importPath="@aure/ui/table"
        >
            <SubGroup label={t.table.dataTableLabel}>
                <DataTable
                    data={tableEmpty ? [] : DEMO_MEMBERS}
                    columns={memberColumns}
                    layout={tableDetached ? "detached" : "contained"}
                    searchable
                    searchDebounceMs={300}
                    searchPlaceholder={t.table.searchPlaceholder}
                    filters={[
                        {
                            key: "status",
                            label: t.table.colStatus,
                            options: [
                                { label: t.table.statusAll, value: undefined },
                                { label: t.table.statusActive, value: "Active" },
                                { label: t.table.statusPending, value: "Pending" },
                                { label: t.table.statusIdle, value: "Idle" },
                            ],
                        },
                        {
                            key: "isLead",
                            label: t.table.roleLevelLabel,
                            options: [
                                { label: t.table.roleAll, value: undefined },
                                { label: t.table.roleLead, value: true },
                                { label: t.table.roleContributor, value: false },
                            ],
                        },
                    ]}
                    sortFields={[
                        { label: t.table.colCommits, value: "commits" },
                        { label: t.table.colMember, value: "name" },
                        { label: t.table.colJoined, value: "joinedAt" },
                    ]}
                    defaultSort={{ columnId: "commits", direction: "desc" }}
                    selectable
                    paginated
                    defaultPageSize={5}
                    pageSizeOptions={[5, 8, 10]}
                    showFirstLast
                    loading={tableLoading}
                    loadingRows={5}
                    emptyTitle={t.table.emptyTitle}
                    emptyDescription={t.table.emptyDesc}
                    bulkActions={(rows, clear) => (
                        <Button
                            size="xs"
                            variant="destructive"
                            leftIcon={<Archive className="size-3.5" />}
                            onClick={() => {
                                toast.info(`Archived ${rows.length} member(s)`);
                                clear();
                            }}
                        >
                            {t.table.bulkArchive}
                        </Button>
                    )}
                    toolbarRight={
                        <div className="flex flex-wrap items-center gap-1.5">
                            <Button
                                size="xs"
                                variant={tableDetached ? "primary-active" : "primary"}
                                onClick={() => setTableDetached((v) => !v)}
                            >
                                {t.table.detachedToggle}
                            </Button>
                            <Button
                                size="xs"
                                variant={tableLoading ? "primary-active" : "primary"}
                                onClick={() => setTableLoading((v) => !v)}
                            >
                                {t.table.loadingToggle}
                            </Button>
                            <Button
                                size="xs"
                                variant={tableEmpty ? "warning-active" : "primary"}
                                onClick={() => setTableEmpty((v) => !v)}
                            >
                                {t.table.emptyToggle}
                            </Button>
                        </div>
                    }
                />
            </SubGroup>

            <SubGroup label={t.table.composableLabel}>
                <Table size="sm" striped>
                    <TableHeader>
                        <TableRow hoverable={false}>
                            <TableHead>{t.table.invoice}</TableHead>
                            <TableHead>{t.table.colStatus}</TableHead>
                            <TableHead>{t.table.method}</TableHead>
                            <TableHead align="end">{t.table.amount}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell className="font-medium dir-ltr">INV-001</TableCell>
                            <TableCell>
                                <Badge size="xs" variant="success">
                                    {t.table.paid}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                                {t.table.card}
                            </TableCell>
                            <TableCell align="end" numeric className="dir-ltr">
                                $250.00
                            </TableCell>
                        </TableRow>
                        <TableRow selected>
                            <TableCell className="font-medium dir-ltr">INV-002</TableCell>
                            <TableCell>
                                <Badge size="xs" variant="warning">
                                    {t.table.statusPending}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                                {t.table.wire}
                            </TableCell>
                            <TableCell align="end" numeric className="dir-ltr">
                                $150.00
                            </TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-medium dir-ltr">INV-003</TableCell>
                            <TableCell>
                                <Badge size="xs" variant="success">
                                    {t.table.paid}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                                {t.table.card}
                            </TableCell>
                            <TableCell align="end" numeric className="dir-ltr">
                                $350.00
                            </TableCell>
                        </TableRow>
                    </TableBody>
                    <TableFooter>
                        <TableRow hoverable={false}>
                            <TableCell colSpan={3}>{t.table.total}</TableCell>
                            <TableCell align="end" numeric className="dir-ltr">
                                $750.00
                            </TableCell>
                        </TableRow>
                    </TableFooter>
                </Table>
            </SubGroup>
        </SectionCard>
    );
}
