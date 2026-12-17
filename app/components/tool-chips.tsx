import { toolIcons } from "../data/shared";

/** A row of tool chips, each with the tool's real mark when it has one (public/icons). */
export function ToolChips({ tools, label, className }: { tools: string[]; label: string; className?: string }) {
  return (
    <ul className={className ? `chips ${className}` : "chips"} aria-label={label}>
      {tools.map((tool) => {
        const icon = toolIcons[tool];
        const shape = icon?.shape === "land" ? "is-land" : icon?.shape === "wide" ? "is-wide" : undefined;
        return (
          <li key={tool} className="chip" data-chip>
            {icon ? (
              // A local SVG mark at 18px: next/image adds nothing here.
              // eslint-disable-next-line @next/next/no-img-element
              <img className={shape} src={`/icons/${icon.file}.svg`} alt="" width={18} height={18} loading="lazy" />
            ) : null}
            {tool}
          </li>
        );
      })}
    </ul>
  );
}
