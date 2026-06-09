import React, { useRef, useState } from "react";
import api, { resolvePhotoUrl, formatApiError } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Upload, Image as ImageIcon, X } from "lucide-react";
import { toast } from "sonner";

/**
 * PhotoUploader
 * Props:
 *   value: current photo URL (relative /uploads/... or absolute)
 *   onChange: (url) => void   (called with the new server-side URL or "")
 *   testId: optional data-testid prefix
 */
export default function PhotoUploader({ value, onChange, testId = "photo" }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File too large (max 5MB)");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    setUploading(true);
    try {
      const { data } = await api.post("/upload/photo", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      onChange(data.url);
      toast.success("Photo uploaded");
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const preview = resolvePhotoUrl(value);

  return (
    <div className="space-y-2">
      <div className="flex items-start gap-3">
        <div className="w-28 h-32 rounded-lg overflow-hidden bg-[#F5EFE3] border border-[#E5E0D8] flex items-center justify-center flex-shrink-0">
          {preview ? (
            <img src={preview} alt="" className="w-full h-full object-cover" />
          ) : (
            <ImageIcon className="w-8 h-8 text-neutral-400" />
          )}
        </div>
        <div className="space-y-2 flex-1">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFile}
            className="hidden"
            data-testid={`${testId}-file-input`}
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            data-testid={`${testId}-upload-btn`}
            className="border-brand text-maroon hover:bg-[#C5A059]/10"
          >
            <Upload className="w-4 h-4 mr-2" />
            {uploading ? "Uploading…" : preview ? "Replace photo" : "Upload photo"}
          </Button>
          {preview && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onChange("")}
              data-testid={`${testId}-clear-btn`}
              className="text-maroon"
            >
              <X className="w-4 h-4 mr-1" /> Remove
            </Button>
          )}
          <p className="text-xs text-neutral-500">JPG, PNG or WEBP. Max 5MB.</p>
        </div>
      </div>
    </div>
  );
}
