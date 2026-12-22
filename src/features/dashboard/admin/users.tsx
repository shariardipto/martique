"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { UserAvatar } from "@/components/layout/user-menu";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { formatDate } from "@/lib/format";
import type { Amount, Profile } from "@/lib/types";
import { Ask, useAction } from "../actions";
import { DataTable } from "../data-table";
import { Async, Money, PageHeader, Panel, StatStrip } from "../parts";

type Person = Pick<Profile, "id" | "name" | "email" | "image" | "role" | "status" | "createdAt">;

export function PersonCell({ person }: { person: { name: string; email: string; image?: string | null } }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <UserAvatar name={person.name} image={person.image} />
      <div className="min-w-0">
        <p className="truncate font-semibold">{person.name}</p>
        <p className="truncate text-sm text-dim">{person.email}</p>
      </div>
    </div>
  );
}

function RoleSelect({ person }: { person: Person }) {
  const { user } = useUser();
  const change = useAction(`${person.name}'s role is changed`);
  return (
    <Select
      value={person.role}
      disabled={change.isPending || user?.id === person.id}
      onValueChange={(role) => change.mutate({ path: `/admin/users/${person.id}`, body: { action: "role", role } })}
    >
      <SelectTrigger size="sm" aria-label={`Role of ${person.name}`} className="w-28">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="buyer">Buyer</SelectItem>
        <SelectItem value="seller">Seller</SelectItem>
        <SelectItem value="admin">Admin</SelectItem>
      </SelectContent>
    </Select>
  );
}

function BlockButton({ person }: { person: Person }) {
  const { user } = useUser();
  if (user?.id === person.id) return null;
  const blocked = person.status === "blocked";
  return (
    <Ask
      trigger={
        <Button size="sm" variant="ghost" className={blocked ? "text-success" : "text-danger"}>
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
      <PageHeader title="Users" text="A blocked user loses access straight away, on every device." />
      <DataTable<Person>
        path="/admin/users"
        rowKey={(person) => person.id}
        search="Search by name or email"
        filters={[
          { name: "role", label: "Role", all: "All roles", options: [{ value: "buyer", label: "Buyers" }, { value: "seller", label: "Sellers" }, { value: "admin", label: "Admins" }] },
          { name: "status", label: "Account status", all: "Any status", options: [{ value: "active", label: "Active" }, { value: "blocked", label: "Blocked" }] },
        ]}
        empty={{ title: "No users yet", text: "People who register will be listed here." }}
        columns={[
          { head: "Name", cell: (person) => <span className="font-semibold">{person.name}</span> },
          { head: "Email", cell: (person) => <span className="break-all">{person.email}</span> },
          { head: "Role", cell: (person) => <RoleSelect person={person} /> },
          { head: "Status", cell: (person) => <StatusBadge status={person.status} /> },
          { head: "Registered", cell: (person) => <span className="whitespace-nowrap">{formatDate(person.createdAt)}</span> },
          {
            head: "Actions",
            wide: true,
            cell: (person) => (
              <span className="flex gap-2">
                <Button asChild size="sm" variant="outline">
                  <Link href={`/dashboard/admin/users/${person.id}`}>View details</Link>
                </Button>
                <BlockButton person={person} />
              </span>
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
    <>
      <Link href="/dashboard/admin/users" className="mb-5 inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline">
        <ArrowLeft className="size-4" aria-hidden /> Users
      </Link>
      <Async query={query}>
        {(person) => (
          <div className="grid gap-6">
            <Panel>
              <div className="flex flex-wrap items-center gap-5">
                <UserAvatar name={person.name} image={person.image} className="size-20 text-2xl" />
                <div className="min-w-0 flex-1">
                  <h1 className="text-3xl font-extrabold">{person.name}</h1>
                  <p className="break-all text-dim">{person.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={person.status} />
                  <RoleSelect person={person} />
                  <BlockButton person={person} />
                </div>
              </div>
              {(person.bio || person.phone) && (
                <p className="mt-5 border-t border-line pt-4">
                  {person.bio} {person.phone && <span className="block text-dim">Phone: {person.phone}</span>}
                </p>
              )}
            </Panel>
            <StatStrip
              stats={[
                { label: "Paid orders", value: person.orders },
                { label: "Total spent", value: <Money amount={person.spent} /> },
                { label: "Products", value: person.products },
                { label: "Registered", value: formatDate(person.createdAt) },
              ]}
            />
            {(person.store || person.application) && (
              <Panel title="Store">
                <p className="font-semibold">{person.store?.name ?? person.application?.storeName}</p>
                <p className="mt-1 max-w-2xl text-dim">{person.store?.description ?? person.application?.storeDescription}</p>
                {person.application && (
                  <p className="mt-4 flex items-center gap-3">
                    Application <StatusBadge status={person.application.status} />
                  </p>
                )}
                {person.store && person.role === "seller" && person.status === "active" && (
                  <Button asChild variant="outline" size="sm" className="mt-4">
                    <Link href={`/sellers/${person.store.slug}`}>See the store</Link>
                  </Button>
                )}
              </Panel>
            )}
          </div>
        )}
      </Async>
    </>
  );
}
