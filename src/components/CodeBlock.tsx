import type { Example } from "@/lib/products";

function renderLine(line: string, language: string) {
  if (language !== "bash") {
    return <span className="text-ink-2">{line || " "}</span>;
  }
  const hash = line.indexOf("  #");
  const command = hash >= 0 ? line.slice(0, hash) : line;
  const comment = hash >= 0 ? line.slice(hash) : "";
  const [first, ...rest] = command.split(" ");
  return (
    <>
      {command.trim() && !command.startsWith(" ") ? (
        <>
          <span className="select-none text-ink-3">$ </span>
          <span className="text-accent">{first}</span>
          <span className="text-ink">{rest.length ? ` ${rest.join(" ")}` : ""}</span>
        </>
      ) : (
        <span className="text-ink">{command || " "}</span>
      )}
      {comment ? <span className="text-ink-3">{comment}</span> : null}
    </>
  );
}

export function CodeBlock({ example }: { example: Example }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-[#0a0b0d]">
      <figcaption className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </span>
        <span className="label !text-[0.65rem]">{example.title}</span>
      </figcaption>
      <pre className="overflow-x-auto p-5 font-mono text-[0.8rem] leading-relaxed">
        <code>
          {example.code.split("\n").map((line, index) => (
            <span key={index} className="block whitespace-pre">
              {renderLine(line, example.language)}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
