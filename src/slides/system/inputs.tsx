"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Button, Field } from "@/design-system";
import { Rules } from "./rules";

const fields = [
  { label: "First name", value: "Jordan" },
  { label: "Last name", value: "Taylor" },
  { label: "City of birth", value: "Austin" },
  { label: "City of residence", value: "Houston" },
];

export function InputsSlide() {
  return (
    <SlideFrame
      title="Keep the label in view"
      states={["Label inside", "Label outside"]}
      initialState={1}
      demo={(state) => (
        <Stage>
          <div className="flex h-full flex-col p-8">
            <h2 className="text-[32px] font-bold">Your details</h2>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5">
              {fields.map(({ label, value }) =>
                state === 1 ? (
                  <Field key={label} label={label} defaultValue={value} />
                ) : (
                  <input
                    key={label}
                    aria-label={label}
                    placeholder={label}
                    defaultValue={value}
                    className="h-10 w-full border border-ds-border px-3 outline-none focus:border-black"
                  />
                )
              )}
              {state === 1 ? (
                <Field label="Email" defaultValue="jordan@example.com" disabled hint="Managed by your company." />
              ) : (
                <input
                  aria-label="Email"
                  placeholder="Email"
                  defaultValue="jordan@example.com"
                  readOnly
                  className="h-10 w-full border border-ds-border px-3 outline-none"
                />
              )}
            </div>
            <div className="mt-auto flex gap-3">
              <Button kind="solid">Save</Button>
              <Button>Cancel</Button>
            </div>
          </div>
        </Stage>
      )}
    >
      <Rules
        items={[
          "Labels sit outside the field, so they never disappear. With labels inside, which city is which?",
          "Fields are at least 40px high, to match buttons.",
          "A disabled field looks disabled. Say why when you can.",
        ]}
      />
    </SlideFrame>
  );
}
