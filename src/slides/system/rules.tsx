export function Rules({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-[0.6em]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
