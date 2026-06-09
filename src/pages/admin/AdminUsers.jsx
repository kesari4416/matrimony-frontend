import React, { useEffect, useState } from "react";
import api from "@/lib/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  useEffect(() => { api.get("/admin/users").then((r) => setUsers(r.data)); }, []);
  return (
    <div>
      <div className="ornament-divider mb-2"><span className="text-xs uppercase tracking-[0.3em]">Manage</span></div>
      <h1 className="font-serif text-4xl text-maroon mb-6">Users</h1>
      <div className="bg-white border border-[#E5E0D8] rounded-xl overflow-x-auto" data-testid="users-table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Paid</TableHead>
              <TableHead>Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id} data-testid={`user-row-${u.id}`}>
                <TableCell className="font-medium">{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.phone || "—"}</TableCell>
                <TableCell><Badge className={u.role === "admin" ? "bg-maroon text-white border-0" : "bg-neutral-200 text-neutral-700 border-0"}>{u.role}</Badge></TableCell>
                <TableCell>{u.paid ? <Badge className="bg-emerald-100 text-emerald-800 border-0">Paid</Badge> : <Badge className="bg-amber-100 text-amber-800 border-0">No</Badge>}</TableCell>
                <TableCell className="text-sm text-neutral-600">{new Date(u.created_at).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
