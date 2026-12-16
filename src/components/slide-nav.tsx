"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

type Target = { href: string; title: string } | undefined;

export function SlideNav({ prev, next, position }: { prev: Target; next: Target; position: string }) {
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      if (event.target instanceof Element && event.target.closest("input, textarea, select")) return;
      // Presentation clickers send PageUp and PageDown.
      const target =
        event.key === "ArrowLeft" || event.key === "PageUp"
          ? prev
          : event.key === "ArrowRight" || event.key === "PageDown"
            ? next
            : undefined;
      if (!target) return;
      event.preventDefault();
      router.push(target.href);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prev, next, router]);

  const link = (target: Target, label: string, icon: React.ReactNode) =>
    target ? (
      <Link href={target.href} aria-label={`${label}: ${target.title}`} className={buttonVariants({ variant: "ghost", size: "icon-lg" })}>
        {icon}
      </Link>
    ) : (
      <span aria-hidden className={buttonVariants({ variant: "ghost", size: "icon-lg", className: "opacity-25 pointer-events-none" })}>
        {icon}
      </span>
    );

  return (
    <nav aria-label="Slides" className="flex items-center gap-1">
      {link(prev, "Previous", <ArrowLeft />)}
      <span className="min-w-12 text-center tabular-nums">{position}</span>
      {link(next, "Next", <ArrowRight />)}
    </nav>
  );
}
