"use client";

import { useState } from "react";
import { ChartColumn, ChevronDown, Folder, House, PanelLeftClose, PanelLeftOpen, Settings, Users } from "lucide-react";
import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { IconButton } from "@/design-system";
import { cn } from "@/lib/utils";
import { Rules } from "./rules";

const items = [
  { label: "Home", icon: House },
  { label: "Projects", icon: Folder, children: ["Active", "Drafts", "Archive"] },
  { label: "People", icon: Users },
  { label: "Reports", icon: ChartColumn },
  { label: "Settings", icon: Settings },
];

function PageContent({ title }: { title: string }) {
  return (
    <div className="flex-1 p-8">
      <h2 className="text-[32px] font-bold">{title}</h2>
      <ul className="mt-6 border border-ds-border">
        {["Website refresh", "Mobile app", "Design system"].map((name) => (
          <li key={name} className="border-b border-ds-border px-4 py-5 font-bold last:border-0">{name}</li>
        ))}
      </ul>
    </div>
  );
}

function SideNav({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <div className="flex h-full">
      <nav
        aria-label="Example side navigation"
        className={cn(
          "flex shrink-0 flex-col gap-1 border-r border-ds-border p-3 transition-[width] duration-200 motion-reduce:transition-none",
          collapsed ? "w-[67px]" : "w-[220px]"
        )}
      >
        {items.map(({ label, icon: Icon, children }) => (
          <div key={label} className={cn("border border-transparent", children && "border-ds-border bg-ds-gray")}>
            <button
              type="button"
              aria-label={label}
              title={collapsed ? label : undefined}
              className={cn("flex h-10 w-full items-center gap-3 overflow-hidden px-[10px] text-left hover:bg-ds-gray", children && "font-bold")}
            >
              <Icon className="size-5 shrink-0" aria-hidden />
              {!collapsed && label}
            </button>
            {!collapsed &&
              children?.map((child, i) => (
                <button
                  key={child}
                  type="button"
                  className={cn("flex h-10 w-full items-center pl-[42px] text-left", i === 0 && "font-bold")}
                >
                  {child}
                </button>
              ))}
          </div>
        ))}
        <div className="mt-auto">
          <IconButton label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed} onClick={onToggle}>
            {collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
          </IconButton>
        </div>
      </nav>
      <PageContent title="Active projects" />
    </div>
  );
}

function TopNav() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex h-full flex-col">
      <nav aria-label="Example top navigation" className="flex h-16 items-center gap-1 border-b border-ds-border px-5">
        {["Home", "Projects", "People", "Reports"].map((label) => (
          <button
            key={label}
            type="button"
            className={cn("h-10 border border-transparent px-3 hover:bg-ds-gray", label === "Projects" && "border-ds-border bg-ds-gray font-bold")}
          >
            {label}
          </button>
        ))}
        <div className="relative ml-auto">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-10 items-center gap-2 px-3 font-bold hover:bg-ds-gray">
            Maya Okafor <ChevronDown className={cn("size-4", open && "rotate-180")} aria-hidden />
          </button>
          {open && (
            <div className="absolute top-12 right-0 z-10 w-48 border border-ds-border bg-white">
              {["Profile", "Account settings", "Sign out"].map((label) => (
                <button key={label} type="button" className="block h-10 w-full px-3 text-left hover:bg-ds-gray">{label}</button>
              ))}
            </div>
          )}
        </div>
      </nav>
      <PageContent title="Projects" />
    </div>
  );
}

export function NavigationSlide() {
  return (
    <SlideFrame
      title="Navigation shows where you are"
      states={["Side nav", "Collapsed", "Top nav"]}
      demo={(state, setState) => (
        <Stage>
          {state === 2 ? <TopNav /> : <SideNav collapsed={state === 1} onToggle={() => setState(state === 1 ? 0 : 1)} />}
        </Stage>
      )}
    >
      <Rules
        items={[
          "Side nav pairs an icon with text.",
          "A subtle background marks the active group.",
          "The sidebar collapses to icons and expands again.",
          "Top nav keeps main links on the left and the user menu on the right.",
        ]}
      />
    </SlideFrame>
  );
}
