import type { Example } from "@/lib/products";

function renderLine(line: string, language: string) {
  if (language !== "bash") {
    return <span className="text-[#d9d4ca]">{line || " "}</span>;
  }
  if (line.startsWith("#")) {
    return <span className="text-[#8a8378]">{line}</span>;
  }
  const hash = line.indexOf("  #");
  const command = hash >= 0 ? line.slice(0, hash) : line;
  const comment = hash >= 0 ? line.slice(hash) : "";
  const [first, ...rest] = command.split(" ");
  return (
    <>
      {command.trim() && !command.startsWith(" ") ? (
        <>
          <span className="select-none text-[#8a8378]">$ </span>
          <span className="text-[#ff8a3d]">{first}</span>
          <span className="text-[#f4f1ea]">{rest.length ? ` ${rest.join(" ")}` : ""}</span>
        </>
      ) : (
        <span className="text-[#f4f1ea]">{command || " "}</span>
      )}
      {comment ? <span className="text-[#8a8378]">{comment}</span> : null}
    </>
  );
}

export function CodeBlock({ example }: { example: Example }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-night bg-night shadow-[0_18px_40px_-24px_rgba(21,19,15,0.6)]">
      <figcaption className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </span>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#a8a196]">{example.title}</span>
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
