import { cn } from "@/lib/utils";

/*
 * The running example for Product Design: an invented clinic-booking product.
 * Every slide builds on these figures, so keep them consistent.
 */

export const PRODUCT = "Clinica";

export const survey = {
  question: "What makes booking a doctor's visit hard?",
  size: 40,
  answers: [
    { label: "Waiting on the phone", count: 28 },
    { label: "Times clash with work", count: 24 },
    { label: "Not knowing what to bring", count: 17 },
    { label: "Changing a booking", count: 15 },
    { label: "Finding the clinic", count: 4 },
  ],
};

export const stages = [
  { name: "Notice", today: "Child has a fever at night", target: "Sees open times at once", pain: "The phone line is closed", before: 45, after: 78 },
  { name: "Book", today: "Calls at 8:00, waits 25 min", target: "Picks a time in 2 min", pain: "Long wait, during work", before: 8, after: 88 },
  { name: "Prepare", today: "Guesses what to bring", target: "Gets a short checklist", pain: "Forgets the vaccine card", before: 32, after: 82 },
  { name: "Visit", today: "Sees the doctor", target: "Sees the doctor", pain: "", before: 74, after: 86 },
  { name: "Follow up", today: "Calls again to change it", target: "Moves it in the app", pain: "Back to the phone line", before: 14, after: 84 },
];

export const journeys = [
  { name: "Book a visit", pain: "Waiting on the phone", outcome: "Booked in under 2 minutes, day or night" },
  { name: "Get ready", pain: "Not knowing what to bring", outcome: "Arrives with everything needed" },
  { name: "Change plans", pain: "Changing a booking", outcome: "Moves a visit without calling" },
];

export function SampleNote({ className }: { className?: string }) {
  return <p className={cn("text-[#595959]", className)}>Invented example data</p>;
}

/** Each step of a big journey, and the page where it happens. */
export const journeyPages = [
  { journey: "Book a visit", steps: [["See open times", "Find a time"], ["Choose which child", "Confirm visit"], ["Know it is set", "Visit details"]] },
  { journey: "Get ready", steps: [["Open the visit", "Visit details"], ["See what to bring", "Checklist"], ["Find the vaccine record", "Child profile"]] },
  { journey: "Change plans", steps: [["Open the visit", "Visit details"], ["Pick another time", "Move visit"], ["Call it off", "Cancel visit"]] },
];

/** In build order. The first four are the stories on the user stories slide. */
export const backlog = [
  { story: "See open times for my clinic", journey: "Book a visit", priority: "Must", size: "M" },
  { story: "Book an open time", journey: "Book a visit", priority: "Must", size: "M" },
  { story: "Book for one of my children", journey: "Book a visit", priority: "Must", size: "S" },
  { story: "Get a confirmation", journey: "Book a visit", priority: "Must", size: "S" },
  { story: "See what to bring", journey: "Get ready", priority: "Must", size: "S" },
  { story: "Move a visit to another time", journey: "Change plans", priority: "Should", size: "M" },
  { story: "Cancel a visit", journey: "Change plans", priority: "Should", size: "S" },
  { story: "Get a reminder the day before", journey: "Get ready", priority: "Should", size: "S" },
  { story: "Share a visit with my partner", journey: "Get ready", priority: "Could", size: "M" },
];
