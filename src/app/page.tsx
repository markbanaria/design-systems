import Link from "next/link";
import { topics } from "@/content/workshop";
import { getSlide } from "@/slides";

export default function Home() {
  return (
    <main className="min-h-dvh p-5 lg:p-10">
      <h1 className="pb-16 text-[clamp(3rem,9vw,10rem)] leading-[0.9] font-bold tracking-[-0.045em] lg:pb-28">
        Design
        <br />
        Workshop
      </h1>
      {topics.map((topic) => (
        <section key={topic.slug} className="grid gap-6 border-t-4 border-foreground pt-3 pb-14 lg:grid-cols-3 lg:gap-10">
          <h2 className="text-3xl leading-tight font-bold tracking-tight">{topic.title}</h2>
          <ul className="text-2xl lg:col-span-2">
            {topic.lessons.length === 0 && <li className="text-muted-foreground">Content to come</li>}
            {topic.lessons.map((lesson) => (
              <li key={lesson.slug} className="border-b border-border first:-mt-2">
                {getSlide(topic.slug, lesson.slug) ? (
                  <Link href={`/${topic.slug}/${lesson.slug}`} className="block py-2.5 hover:text-signal-red">
                    {lesson.title}
                  </Link>
                ) : (
                  <span className="flex justify-between gap-4 py-2.5 text-muted-foreground">
                    {lesson.title}
                    <span className="text-base">Content to come</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
