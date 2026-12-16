"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Avatar, Button, Card, GrayBox } from "@/design-system";
import { Rules } from "./rules";

const people = [
  { initials: "MO", name: "Maya Okafor", role: "Product designer" },
  { initials: "JL", name: "Jonas Lind", role: "Researcher" },
  { initials: "PS", name: "Priya Shah", role: "Engineer" },
  { initials: "TB", name: "Tom Berg", role: "Content designer" },
];

export function SurfacesSlide() {
  return (
    <SlideFrame
      title="One border, one gray"
      demo={() => (
        <Stage>
          <div className="flex h-full flex-col gap-6 p-8">
            <h2 className="text-[32px] font-bold">Team</h2>
            <div className="grid grid-cols-2 gap-4">
              {people.map(({ initials, name, role }) => (
                <Card key={name} className="flex items-center gap-4">
                  <Avatar initials={initials} />
                  <div>
                    <p className="font-bold">{name}</p>
                    <p>{role}</p>
                  </div>
                </Card>
              ))}
            </div>
            <GrayBox className="mt-auto flex items-center justify-between p-6">
              <div>
                <p className="font-bold">Two seats left</p>
                <p className="mt-1">Invite someone to join this workspace.</p>
              </div>
              <Button kind="solid">Invite</Button>
            </GrayBox>
          </div>
        </Stage>
      )}
    >
      <Rules
        items={[
          "Cards are white with a #DCDCDC border.",
          "Gray boxes are #FAFAFA with the same border.",
          "Avatars are 72px.",
        ]}
      />
    </SlideFrame>
  );
}
