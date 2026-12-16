import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SlideNav } from "@/components/slide-nav";
import { getSlide, readyLessons } from "@/slides";

type Props = PageProps<"/[topic]/[lesson]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return readyLessons.map(({ topic, lesson }) => ({ topic: topic.slug, lesson: lesson.slug }));
}

async function findLesson(params: Props["params"]) {
  const { topic, lesson } = await params;
  const deck = readyLessons.filter((entry) => entry.topic.slug === topic);
  const index = deck.findIndex((entry) => entry.lesson.slug === lesson);
  if (index === -1) notFound();
  return { deck, index };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { deck, index } = await findLesson(params);
  return { title: deck[index].lesson.title };
}

export default async function LessonPage({ params }: Props) {
  const { deck, index } = await findLesson(params);
  const { topic, lesson } = deck[index];
  const target = (i: number) =>
    deck[i] && { href: `/${topic.slug}/${deck[i].lesson.slug}`, title: deck[i].lesson.title };

  return (
    <main className="flex min-h-dvh flex-col lg:h-dvh">
      <header className="flex items-center justify-between gap-4 px-5 pt-3 lg:px-10">
        <p className="flex flex-wrap gap-x-4">
          <Link href="/" className="font-bold hover:underline">
            Design Workshop
          </Link>
          <span>{topic.title}</span>
        </p>
        <SlideNav prev={target(index - 1)} next={target(index + 1)} position={`${index + 1} / ${deck.length}`} />
      </header>
      {getSlide(topic.slug, lesson.slug)}
    </main>
  );
}
