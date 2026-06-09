import React, { useEffect, useState } from "react";
import api, { formatApiError } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Plus } from "lucide-react";
import { toast } from "sonner";

export default function AdminCategories() {
  const [cats, setCats] = useState([]);
  const [form, setForm] = useState({ type: "religion", name: "", parent: "_root" });

  const load = async () => {
    const { data } = await api.get("/categories");
    setCats(data);
  };
  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!form.name) return toast.error("Name required");
    try {
      await api.post("/categories", { type: form.type, name: form.name, parent: form.parent === "_root" ? null : form.parent });
      toast.success("Category added");
      setForm({ ...form, name: "" });
      load();
    } catch (e) { toast.error(formatApiError(e)); }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this category (and its children)?")) return;
    await api.delete(`/categories/${id}`);
    toast.success("Deleted");
    load();
  };

  const roots = cats.filter((c) => !c.parent);
  const childrenOf = (id) => cats.filter((c) => c.parent === id);
  const filteredRoots = roots.filter((c) => c.type === form.type);

  return (
    <div>
      <div className="ornament-divider mb-2"><span className="text-xs uppercase tracking-[0.3em]">Manage</span></div>
      <h1 className="font-serif text-4xl text-maroon mb-6">Categories & sub-categories</h1>

      <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 mb-8" data-testid="add-category-form">
        <div className="grid sm:grid-cols-[180px_180px_1fr_auto] gap-3 items-end">
          <div>
            <Label className="text-xs">Type</Label>
            <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v, parent: "_root" })}>
              <SelectTrigger data-testid="cat-type" className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="religion">Religion / Caste</SelectItem>
                <SelectItem value="community">Community / Sub</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">Parent (optional)</Label>
            <Select value={form.parent} onValueChange={(v) => setForm({ ...form, parent: v })}>
              <SelectTrigger data-testid="cat-parent" className="mt-1"><SelectValue placeholder="Root" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="_root">Root (no parent)</SelectItem>
                {filteredRoots.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">Name</Label>
            <Input data-testid="cat-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1" placeholder="e.g. Iyer" />
          </div>
          <Button data-testid="cat-add-btn" onClick={add} className="bg-maroon text-white hover:bg-[#5A1720] h-10"><Plus className="w-4 h-4 mr-1" /> Add</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6" data-testid="categories-tree">
        {["religion", "community"].map((t) => (
          <div key={t} className="bg-white border border-[#E5E0D8] rounded-xl p-6">
            <h2 className="font-serif text-2xl text-maroon mb-3">{t === "religion" ? "Religion → Caste" : "Community → Sub-community"}</h2>
            <div className="space-y-3">
              {roots.filter((c) => c.type === t).length === 0 && <div className="text-neutral-500 italic text-sm">None yet</div>}
              {roots.filter((c) => c.type === t).map((root) => (
                <div key={root.id} className="border border-[#E5E0D8] rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div className="font-medium text-maroon">{root.name}</div>
                    <Button data-testid={`cat-del-${root.id}`} variant="ghost" size="sm" onClick={() => remove(root.id)}><Trash2 className="w-4 h-4 text-maroon" /></Button>
                  </div>
                  {childrenOf(root.id).length > 0 && (
                    <ul className="mt-2 pl-4 border-l border-[#E5E0D8] space-y-1">
                      {childrenOf(root.id).map((ch) => (
                        <li key={ch.id} className="flex items-center justify-between text-sm py-1">
                          <span>{ch.name}</span>
                          <Button data-testid={`cat-del-${ch.id}`} variant="ghost" size="sm" onClick={() => remove(ch.id)}><Trash2 className="w-3.5 h-3.5 text-maroon" /></Button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
