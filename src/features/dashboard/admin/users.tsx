"use client";

import { useQuery } from "@tanstack/react-query";
import { CalendarDays, Package, Receipt, ShieldCheck, ShoppingBag, Store, Wallet } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Crowd } from "@/components/art/office";
import { UserAvatar } from "@/components/layout/user-avatar";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { formatDate } from "@/lib/format";
import type { Amount, Profile } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Ask, useAction } from "../actions";
import { DataTable, RowActions } from "../data-table";
import { IdCard } from "../id-card";
import { Async, Facts, Money, PageHeader, Panel, Tags } from "../parts";

type Person = Pick<Profile, "id" | "name" | "email" | "image" | "role" | "status" | "createdAt">;

interface PersonCellProps {
  person: { name: string; image?: string | null };
  /** The second line: the address, or what they wrote about. */
  note: ReactNode;
  /** The table has the second line in a column of its own. */
  apart?: boolean;
}

export function PersonCell({ person, note, apart }: PersonCellProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <UserAvatar name={person.name} image={person.image} className="size-10 shrink-0 border-2 border-outline" />
      <div className="min-w-0">
        <p className="truncate font-semibold">{person.name}</p>
        <p className={cn("truncate text-sm text-dim", apart && "@list:hidden")}>{note}</p>
      </div>
    </div>
  );
}

/** With too little room it breaks before the @, not somewhere in a word. */
const EmailText = ({ children }: { children: string }) => (
  <span className="block text-sm wrap-break-word">
    {children.split("@")[0]}
    <wbr />@{children.split("@")[1]}
  </span>
);

function RoleSelect({ person }: { person: Person }) {
  const { user } = useUser();
  const change = useAction(`${person.name}'s role is changed`);
  return (
    <Select
      value={person.role}
      disabled={change.isPending || user?.id === person.id}
      onValueChange={(role) => change.mutate({ path: `/admin/users/${person.id}`, body: { action: "role", role } })}
    >
      <SelectTrigger size="sm" aria-label={`Role of ${person.name}`} className="w-28 border-[2.5px] font-medium data-[size=sm]:rounded-full @max-list:data-[size=sm]:h-10">
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        <SelectItem value="buyer" icon={<ShoppingBag />}>
          Buyer
        </SelectItem>
        <SelectItem value="seller" icon={<Store />}>
          Seller
        </SelectItem>
        <SelectItem value="admin" icon={<ShieldCheck />}>
          Admin
        </SelectItem>
      </SelectContent>
    </Select>
  );
}

/** `solid`: for a dark place, where a red word alone can't be read. */
function BlockButton({ person, solid }: { person: Person; solid?: boolean }) {
  const { user } = useUser();
  if (user?.id === person.id) return null;
  const blocked = person.status === "blocked";
  return (
    <Ask
      trigger={
        <Button size={solid ? "default" : "sm"} variant={blocked ? (solid ? "default" : "outline") : solid ? "destructive" : "away"}>
          {blocked ? "Unblock" : "Block"}
        </Button>
      }
      title={blocked ? `Unblock ${person.name}?` : `Block ${person.name}?`}
      text={
        blocked
          ? "They can log in, buy and sell again. A seller's products go back on sale."
          : "They're logged out at once and can't buy, sell, upload or download. A seller's products leave the shop."
      }
      confirm={blocked ? "Unblock user" : "Block user"}
      done={blocked ? "User unblocked" : "User blocked"}
      danger={!blocked}
      request={() => ({ path: `/admin/users/${person.id}`, body: { action: blocked ? "unblock" : "block" } })}
    />
  );
}

export function Users() {
  return (
    <>
      <PageHeader art={<Crowd />} title="Users" text="A blocked user loses access straight away, on every device." />
      <DataTable<Person>
        path="/admin/users"
        rowKey={(person) => person.id}
        rowHref={(person) => `/dashboard/admin/users/${person.id}`}
        search="Name or email"
        filters={[
          { name: "role", label: "Role", all: "All roles", options: [{ value: "buyer", label: "Buyers" }, { value: "seller", label: "Sellers" }, { value: "admin", label: "Admins" }] },
          { name: "status", label: "Account status", all: "All", options: [{ value: "active", label: "Active" }, { value: "blocked", label: "Blocked" }] },
        ]}
        empty={{ title: "No users yet", text: "People who register will be listed here." }}
        columns={[
          { head: "Name", card: "title", cell: (person) => <PersonCell person={person} note={person.email} apart /> },
          { head: "Email", only: "table", cell: (person) => <EmailText>{person.email}</EmailText> },
          { head: "Role", cell: (person) => <RoleSelect person={person} /> },
          { head: "Status", card: "mark", cell: (person) => <StatusBadge status={person.status} /> },
          { head: "Registered", card: "when", cell: (person) => <span className="whitespace-nowrap">{formatDate(person.createdAt)}</span> },
          {
            head: "Actions",
            card: "actions",
            cell: (person) => (
              <RowActions>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/dashboard/admin/users/${person.id}`}>View details</Link>
                </Button>
                <BlockButton person={person} />
              </RowActions>
            ),
          },
        ]}
      />
    </>
  );
}

interface UserDetails extends Profile {
  orders: number;
  spent: Amount;
  products: number;
}

export function UserPage({ id }: { id: string }) {
  const query = useQuery({
    queryKey: ["detail", "user", id],
    queryFn: ({ signal }) => api<{ data: UserDetails }>(`/admin/users/${id}`, { signal }).then(({ data }) => data),
  });
  return (
    <Async whole query={query}>
      {(person) => (
        <>
          <PageHeader
            back={{ href: "/dashboard/admin/users", label: "Users" }}
            title={person.name}
            action={
              <>
                <RoleSelect person={person} />
                <BlockButton person={person} solid />
              </>
            }
          />
          <Tags
            className="mb-8"
            tags={[
              { label: "Paid orders", value: person.orders, icon: Receipt, tone: "orange" },
              { label: "Total spent", value: <Money amount={person.spent} />, icon: Wallet, tone: "green" },
              { label: "Products", value: person.products, icon: Package, tone: "violet" },
              { label: "Registered", value: formatDate(person.createdAt), icon: CalendarDays, tone: "blue" },
            ]}
          />
          <div className="grid items-start gap-6 xl:grid-cols-2">
            <IdCard name={person.name} image={person.image} email={person.email} role={person.role}>
              <Facts
                list={[
                  ["Status", <StatusBadge key="status" status={person.status} />],
                  ["Phone", person.phone || "Not given"],
                  ["Bio", person.bio || "Not given"],
                ]}
              />
            </IdCard>
            {(person.store || person.application) && (
              <Panel title={person.store?.name ?? person.application!.storeName}>
                <p>{person.store?.description ?? person.application?.storeDescription}</p>
                {person.application && (
                  <p className="mt-4 flex items-center gap-3 font-medium">
                    Seller application <StatusBadge status={person.application.status} />
                  </p>
                )}
                {person.store && person.role === "seller" && person.status === "active" && (
                  <Button asChild variant="outline" className="mt-5">
                    <Link href={`/sellers/${person.store.slug}`}>See the store</Link>
                  </Button>
                )}
              </Panel>
            )}
          </div>
        </>
      )}
    </Async>
  );
}
