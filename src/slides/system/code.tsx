import { cn } from "@/lib/utils";

export function Code({ file, className, children }: { file?: string; className?: string; children: string }) {
  return (
    <div className={cn("border border-ds-border bg-ds-gray", className)}>
      {file && <p className="border-b border-ds-border px-4 py-2.5 font-bold">{file}</p>}
      <pre className="overflow-x-auto p-4 font-mono leading-[1.3]">{children}</pre>
    </div>
  );
}
