import type { ComponentProps, ReactNode } from "react";
import { Button as BaseButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/*
 * The workshop style guide as components.
 * Type: 14 body, 21/24/32 page headers, 40/64 banner headers, line height 1.3.
 * Color: white, #fafafa, #dcdcdc and black; the action color only on actions.
 */

/** Keyboard focus: the same black outline on every control. */
const focusStyle =
  "outline-none focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black focus-visible:outline-solid";

const disabledStyle =
  "disabled:cursor-not-allowed disabled:border-ds-border disabled:bg-ds-gray disabled:text-[#707070] disabled:opacity-100";

const inputStyle = cn("w-full border border-ds-border bg-white px-3 text-[14px]", focusStyle, disabledStyle);

const buttonStyles = {
  /** The main action. One per page. */
  solid: "border-ds-action bg-ds-action text-white hover:text-white hover:bg-[color-mix(in_srgb,var(--ds-action)_80%,black)]",
  /** Every other action. */
  outline: "border-ds-action bg-white text-ds-action hover:bg-[#ebebeb] hover:text-ds-action",
  /** Minor actions, or many in one place. */
  neutral: "border-ds-border bg-white text-black hover:bg-[#ebebeb] hover:text-black",
};

export function Button({
  kind = "outline",
  className,
  ...props
}: Omit<ComponentProps<typeof BaseButton>, "className"> & { kind?: keyof typeof buttonStyles; className?: string }) {
  return (
    <BaseButton
      variant="outline"
      className={cn("h-10 border px-4 text-[14px] leading-[1.3] font-bold shadow-none transition-[background-color] duration-100 ease-out active:not-aria-[haspopup]:translate-y-0", buttonStyles[kind], focusStyle, disabledStyle, className)}
      {...props}
    />
  );
}

export function IconButton({ label, className, children, ...props }: Omit<ComponentProps<typeof BaseButton>, "className"> & { label: string; className?: string }) {
  return (
    <BaseButton
      variant="ghost"
      aria-label={label}
      title={label}
      className={cn("size-10 text-black hover:bg-[#ebebeb] hover:text-black aria-expanded:bg-transparent aria-expanded:hover:bg-[#ebebeb]", focusStyle, disabledStyle, className)}
      {...props}
    >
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

/** One-line inputs: text, email, date, time and file. */
export function Field({ label, hint, className, ...props }: ComponentProps<"input"> & { label: string; hint?: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-bold">{label}</span>
      <input
        className={cn(
          inputStyle,
          "h-10 file:mr-3 file:h-full file:border-0 file:border-r file:border-solid file:border-ds-border file:bg-white file:px-4 file:font-bold file:text-black hover:file:bg-[#ebebeb]",
          props.type === "file" && "pl-0",
          className
        )}
        {...props}
      />
      {hint && <span className="mt-1.5 block">{hint}</span>}
    </label>
  );
}

export function TextArea({ label, hint, ...props }: Omit<ComponentProps<"textarea">, "className"> & { label: string; hint?: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-bold">{label}</span>
      <textarea rows={3} className={cn(inputStyle, "block resize-y py-2.5")} {...props} />
      {hint && <span className="mt-1.5 block">{hint}</span>}
    </label>
  );
}

/** A radio button or checkbox. The whole 40px row is the target. */
export function Choice({ label, ...props }: Omit<ComponentProps<"input">, "className" | "type"> & { label: string; type: "radio" | "checkbox" }) {
  return (
    <label className="flex min-h-10 items-center gap-3">
      <input className={cn("size-5 accent-ds-action", focusStyle)} {...props} />
      {label}
    </label>
  );
}

export function ChoiceGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="font-bold">{label}</legend>
      {children}
    </fieldset>
  );
}

/** Chat input: text, attachment and voice in one box. */
export function ComboInput({ label, actions, send, ...props }: Omit<ComponentProps<"textarea">, "className"> & { label: string; actions: ReactNode; send: ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block font-bold" htmlFor={props.id}>{label}</label>
      <div className="border border-ds-border bg-white has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-offset-2 has-[textarea:focus-visible]:outline-black has-[textarea:focus-visible]:outline-solid">
        <textarea rows={2} className="block w-full resize-none bg-transparent px-3 pt-3 outline-none" {...props} />
        <div className="flex items-center p-1">
          {actions}
          <span className="ml-auto">{send}</span>
        </div>
      </div>
    </div>
  );
}
