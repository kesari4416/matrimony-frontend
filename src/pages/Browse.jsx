import React, { useEffect, useMemo, useState } from "react";
import api, { formatApiError } from "@/lib/api";
import ProfileCard from "@/components/ProfileCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SlidersHorizontal, Search } from "lucide-react";
import { toast } from "sonner";
import { useT } from "@/i18n/LanguageContext";

export default function Browse() {
  const { t } = useT();
  const [profiles, setProfiles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    gender: "any",
    religion: "any",
    caste: "any",
    community: "any",
    sub_community: "any",
    location: "",
    age_min: "",
    age_max: "",
    q: "",
  });

  const religions = categories.filter((c) => c.type === "religion" && !c.parent);
  const castes = categories.filter((c) => c.type === "religion" && c.parent_name && (filters.religion === "any" || c.parent_name === filters.religion));
  const communities = categories.filter((c) => c.type === "community" && !c.parent);
  const subComms = categories.filter((c) => c.type === "community" && c.parent_name && (filters.community === "any" || c.parent_name === filters.community));

  useEffect(() => {
    api.get("/categories").then((r) => setCategories(r.data)).catch(() => {});
  }, []);

  const fetchProfiles = async () => {
    setLoading(true);
    const params = {};
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== "" && v !== "any" && v !== null) params[k] = v;
    });
    try {
      const { data } = await api.get("/profiles", { params });
      setProfiles(data);
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProfiles(); // eslint-disable-line react-hooks/exhaustive-deps
  }, []);

  const apply = (e) => { e?.preventDefault?.(); fetchProfiles(); };

  const reset = () => {
    setFilters({ gender: "any", religion: "any", caste: "any", community: "any", sub_community: "any", location: "", age_min: "", age_max: "", q: "" });
    setTimeout(fetchProfiles, 0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="ornament-divider mb-2"><span className="text-xs uppercase tracking-[0.3em]">{t("browse_label")}</span></div>
          <h1 className="font-serif text-5xl text-maroon">{t("find_match")}</h1>
          <p className="text-neutral-700 mt-1">{loading ? t("loading") : `${profiles.length} ${profiles.length !== 1 ? t("verified_profile_count_p") : t("verified_profile_count")}`}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-8">
        <aside className="bg-white border border-[#E5E0D8] rounded-xl p-5 h-fit lg:sticky lg:top-20">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="w-4 h-4 text-brand" />
            <span className="font-medium text-maroon">{t("filters")}</span>
          </div>
          <form onSubmit={apply} className="space-y-4">
            <div>
              <Label className="text-xs">{t("search")}</Label>
              <div className="relative mt-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <Input data-testid="filter-q" value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value })} placeholder={t("search_ph")} className="pl-9" />
              </div>
            </div>

            <div>
              <Label className="text-xs">{t("looking_for")}</Label>
              <Select value={filters.gender} onValueChange={(v) => setFilters({ ...filters, gender: v })}>
                <SelectTrigger data-testid="filter-gender" className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{t("any")}</SelectItem>
                  <SelectItem value="female">{t("bride")}</SelectItem>
                  <SelectItem value="male">{t("groom")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs">{t("religion")}</Label>
              <Select value={filters.religion} onValueChange={(v) => setFilters({ ...filters, religion: v, caste: "any" })}>
                <SelectTrigger data-testid="filter-religion" className="mt-1"><SelectValue placeholder={t("any")} /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{t("any")}</SelectItem>
                  {religions.map((r) => <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs">{t("caste")}</Label>
              <Select value={filters.caste} onValueChange={(v) => setFilters({ ...filters, caste: v })}>
                <SelectTrigger data-testid="filter-caste" className="mt-1"><SelectValue placeholder={t("any")} /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{t("any")}</SelectItem>
                  {castes.map((c) => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs">{t("community")}</Label>
              <Select value={filters.community} onValueChange={(v) => setFilters({ ...filters, community: v, sub_community: "any" })}>
                <SelectTrigger data-testid="filter-community" className="mt-1"><SelectValue placeholder={t("any")} /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{t("any")}</SelectItem>
                  {communities.map((c) => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs">{t("sub_community")}</Label>
              <Select value={filters.sub_community} onValueChange={(v) => setFilters({ ...filters, sub_community: v })}>
                <SelectTrigger data-testid="filter-subcommunity" className="mt-1"><SelectValue placeholder={t("any")} /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{t("any")}</SelectItem>
                  {subComms.map((c) => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs">{t("location")}</Label>
              <Input data-testid="filter-location" value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })} placeholder={t("city")} className="mt-1" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs">{t("min_age")}</Label>
                <Input data-testid="filter-agemin" type="number" value={filters.age_min} onChange={(e) => setFilters({ ...filters, age_min: e.target.value })} className="mt-1" />
              </div>
              <div>
                <Label className="text-xs">{t("max_age")}</Label>
                <Input data-testid="filter-agemax" type="number" value={filters.age_max} onChange={(e) => setFilters({ ...filters, age_max: e.target.value })} className="mt-1" />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button data-testid="apply-filters-btn" type="submit" className="flex-1 bg-maroon text-white hover:bg-[#5A1720]">{t("apply")}</Button>
              <Button data-testid="reset-filters-btn" type="button" variant="outline" onClick={reset} className="border-brand text-maroon">{t("reset")}</Button>
            </div>
          </form>
        </aside>

        <section>
          {loading ? (
            <div className="text-center py-20 text-neutral-600">{t("loading")}</div>
          ) : profiles.length === 0 ? (
            <div className="text-center py-20 text-neutral-600 italic">{t("no_match_filter")}</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6" data-testid="profile-grid">
              {profiles.map((p) => <ProfileCard key={p.id} profile={p} locked />)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
