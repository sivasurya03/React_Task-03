import { Folder, FileText, FileImage, FileArchive, File as FileGeneric, Figma } from "lucide-react";

export function FileTypeIcon({ ext, type, className }: { ext?: string; type: "folder" | "file"; className?: string }) {
  if (type === "folder") return <Folder className={className} />;
  switch (ext) {
    case "figma": return <Figma className={className} />;
    case "docx": case "pdf": return <FileText className={className} />;
    case "psd": case "sketch": return <FileImage className={className} />;
    case "zip": return <FileArchive className={className} />;
    default: return <FileGeneric className={className} />;
  }
}
