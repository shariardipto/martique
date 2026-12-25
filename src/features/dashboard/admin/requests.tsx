"use client";

import type { ReactNode } from "react";
import { Postbox, Rosette } from "@/components/art/office";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import type { Decision } from "@/lib/types";
import { Ask, useAction } from "../actions";
import { DataTable, RowActions, type Column } from "../data-table";
import { PageHeader } from "../parts";
import { PersonCell } from "./users";

const statuses = {
  name: "status",
  label: "Status",
  all: "All",
  options: [
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
  ],
};

interface DecideProps {
  path: string;
  name: string;
  approved: string;
  rejected: string;
  effect: string;
  /** What was decided before. Nobody is rejected twice. */
  before?: string;
}

/** Approve with one click, or reject with a reason the other person will read. */
export function Decide({ path, name, approved, rejected, effect, before }: DecideProps) {
  const approve = useAction(approved);
  return (
    <>
      <Button size="sm" disabled={approve.isPending} onClick={() => approve.mutate({ path, body: { decision: "approve" } })}>
        Approve
      </Button>
      {before !== "rejected" && (
        <Ask
          trigger={
            <Button size="sm" variant="away">
              Reject
            </Button>
          }
          title={`Reject ${name}?`}
          text={effect}
          reason="Reason"
          confirm="Reject"
          done={rejected}
          danger
          request={(reason) => ({ path, body: { decision: "reject", reason } })}
        />
      )}
    </>
  );
}

const ProofLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer nofollow" className="font-medium brush">
    {children}
  </a>
);

interface Request {
  id: string;
  name: string;
  email: string;
  image: string | null;
  storeName: string;
  status: Decision;
  reason?: string;
  submittedAt: string;
}

/** A table has the reason below the status, a card has it below the request. */
const Reason = ({ children }: { children?: string }) => children && <p className="mt-2.5 rounded-md bg-danger-soft px-3 py-2 text-sm text-danger @list:hidden">{children}</p>;

/** When they asked, and what the answer was. */
const answer: Column<Request>[] = [
  { head: "Sent", card: "when", cell: (row) => <span className="whitespace-nowrap">{formatDate(row.submittedAt)}</span> },
  {
    head: "Status",
    card: "mark",
    cell: (row) => (
      <div className="max-w-52">
        <StatusBadge status={row.status} />
        {row.reason && <p className="mt-1.5 text-sm text-dim @max-list:hidden">{row.reason}</p>}
      </div>
    ),
  },
];

export function Applications() {
  return (
    <>
      <PageHeader art={<Postbox />} title="Seller applications" text="Approving one opens the store and changes the role from buyer to seller." />
      <DataTable<Request & { storeDescription: string; portfolioUrl?: string; focus?: string }>
        path="/admin/applications"
        rowKey={(row) => row.id}
        search="Name, email or store"
        filters={[statuses]}
        empty={{ title: "No applications", text: "When someone applies to sell, you'll decide here." }}
        columns={[
          { head: "Applicant", card: "title", cell: (row) => <PersonCell person={row} note={row.email} /> },
          {
            head: "Store",
            card: "text",
            cell: (row) => (
              <div className="max-w-md">
                <p className="font-semibold">{row.storeName}</p>
                <p className="text-dim">{row.storeDescription}</p>
                <p className="mt-1 text-sm">
                  {row.focus && `Sells: ${row.focus}. `}
                  {row.portfolioUrl && <ProofLink href={row.portfolioUrl}>See portfolio</ProofLink>}
                </p>
                <Reason>{row.reason}</Reason>
              </div>
            ),
          },
          ...answer,
          {
            head: "Actions",
            card: "actions",
            cell: (row) =>
              row.status === "pending" && (
                <RowActions>
                  <Decide path={`/admin/applications/${row.id}`} name={row.storeName} approved="Seller approved" rejected="Application rejected" effect="They can read your reason and apply again." />
                </RowActions>
              ),
          },
        ]}
      />
    </>
  );
}

export function Verifications() {
  return (
    <>
      <PageHeader art={<Rosette />} title="Verification" text="Approved sellers get a verified badge on their public page." />
      <DataTable<Request & { legalName: string; country: string; proofUrl: string; note?: string }>
        path="/admin/verifications"
        rowKey={(row) => row.id}
        search="Store or email"
        filters={[statuses]}
        empty={{ title: "No requests", text: "Sellers can ask for the badge from their profile." }}
        columns={[
          { head: "Seller", card: "title", cell: (row) => <PersonCell person={{ ...row, name: row.storeName }} note={row.email} /> },
          {
            head: "Information",
            card: "text",
            cell: (row) => (
              <div className="max-w-md">
                <p>
                  {row.legalName}, {row.country}
                </p>
                <ProofLink href={row.proofUrl}>Open proof</ProofLink>
                {row.note && <p className="mt-1 text-dim">{row.note}</p>}
                <Reason>{row.reason}</Reason>
              </div>
            ),
          },
          ...answer,
          {
            head: "Actions",
            card: "actions",
            cell: (row) =>
              row.status === "pending" && (
                <RowActions>
                  <Decide path={`/admin/verifications/${row.id}`} name={row.storeName} approved="Badge given" rejected="Request rejected" effect="They can read your reason and ask again." />
                </RowActions>
              ),
          },
        ]}
      />
    </>
  );
}
