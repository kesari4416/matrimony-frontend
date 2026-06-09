import React, { useEffect, useState } from "react";
import api from "@/lib/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function AdminInterests() {
  const [list, setList] = useState([]);

  const load = async () => {
    const { data } = await api.get("/interests");
    setList(data);
  };
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/interests/${id}`, null, { params: { status } });
    toast.success("Status updated");
    load();
  };

  return (
    <div>
      <div className="ornament-divider mb-2"><span className="text-xs uppercase tracking-[0.3em]">Manage</span></div>
      <h1 className="font-serif text-4xl text-maroon mb-6">Interest requests</h1>
      <div className="bg-white border border-[#E5E0D8] rounded-xl overflow-x-auto" data-testid="interests-table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>From user</TableHead>
              <TableHead>User contact</TableHead>
              <TableHead>Interested in</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {list.length === 0 && <TableRow><TableCell colSpan={6} className="text-center text-neutral-500 italic py-10">No interest requests yet.</TableCell></TableRow>}
            {list.map((i) => (
              <TableRow key={i.id} data-testid={`interest-row-${i.id}`}>
                <TableCell className="text-sm">{new Date(i.created_at).toLocaleString()}</TableCell>
                <TableCell>{i.user_name}</TableCell>
                <TableCell className="text-sm">
                  <div>{i.user_email}</div>
                  <div className="text-neutral-500">{i.user_phone || "—"}</div>
                </TableCell>
                <TableCell>{i.profile_name}</TableCell>
                <TableCell className="max-w-xs text-sm">{i.message || <span className="italic text-neutral-400">—</span>}</TableCell>
                <TableCell>
                  <Select value={i.status} onValueChange={(v) => updateStatus(i.id, v)}>
                    <SelectTrigger data-testid={`int-status-${i.id}`} className="w-32"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="contacted">Contacted</SelectItem>
                      <SelectItem value="matched">Matched</SelectItem>
                      <SelectItem value="declined">Declined</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
