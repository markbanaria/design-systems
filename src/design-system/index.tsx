import type { ComponentProps, ReactNode } from "react";
import { Button as BaseButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/*
 * The workshop style guide as components.
 * Type: 14 body, 21/24/32 page headers, 40/64 banner headers, line height 1.3.
 * Color: white, #fafafa, #dcdcdc and black; the action color only on actions.
 */

const buttonStyles = {
  /** The main action. One per page. */
  solid: "border-ds-action bg-ds-action text-white hover:bg-ds-action/90",
  /** Every other action. */
  outline: "border-ds-action bg-white text-ds-action hover:bg-ds-gray hover:text-ds-action",
  /** Minor actions, or many in one place. */
  neutral: "border-ds-border bg-white text-black hover:bg-ds-gray",
};

export function Button({
  kind = "outline",
  className,
  ...props
}: Omit<ComponentProps<typeof BaseButton>, "className"> & { kind?: keyof typeof buttonStyles; className?: string }) {
  return (
    <BaseButton
      variant="outline"
      className={cn("h-10 border px-4 text-[14px] leading-[1.3] font-bold shadow-none", buttonStyles[kind], className)}
      {...props}
    />
  );
}

export function IconButton({ label, children, ...props }: Omit<ComponentProps<typeof BaseButton>, "className"> & { label: string }) {
  return (
    <BaseButton variant="ghost" aria-label={label} title={label} className="size-10 text-black hover:bg-ds-gray aria-expanded:bg-transparent aria-expanded:hover:bg-ds-gray" {...props}>
      {children}
    </BaseButton>
  );
}

export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("border border-ds-border bg-white p-4", className)} {...props} />;
}

export function GrayBox({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("border border-ds-border bg-ds-gray p-4", className)} {...props} />;
}

export function Avatar({ initials }: { initials: string }) {
  return (
    <span className="grid size-[72px] shrink-0 place-items-center rounded-full border border-ds-border bg-ds-gray text-[21px] font-bold">
      {initials}
    </span>
  );
}

export function Field({ label, hint, ...props }: ComponentProps<"input"> & { label: string; hint?: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-bold">{label}</span>
      <input
        className="h-10 w-full border border-ds-border bg-white px-3 text-[14px] outline-none focus:border-black disabled:cursor-not-allowed disabled:bg-ds-gray disabled:text-[#707070]"
        {...props}
      />
      {hint && <span className="mt-1.5 block">{hint}</span>}
    </label>
  );
}
