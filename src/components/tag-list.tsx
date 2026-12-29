export default function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-foreground/20 px-3 py-1 text-xs font-medium"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
