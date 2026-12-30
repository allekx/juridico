/**
 * Renderiza corpo do artigo: parágrafos e títulos simples (## / ###).
 */

function renderBlock(block: string, key: string) {
  const trimmed = block.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("### ")) {
    return (
      <h3
        key={key}
        className="mt-8 font-display text-xl font-semibold text-foreground"
      >
        {trimmed.slice(4).trim()}
      </h3>
    );
  }

  if (trimmed.startsWith("## ")) {
    return (
      <h2
        key={key}
        className="mt-10 font-display text-2xl font-semibold text-foreground"
      >
        {trimmed.slice(3).trim()}
      </h2>
    );
  }

  if (trimmed.startsWith("- ")) {
    const items = trimmed
      .split("\n")
      .filter((line) => line.trim().startsWith("- "))
      .map((line) => line.trim().slice(2));
    return (
      <ul key={key} className="list-disc space-y-2 pl-5">
        {items.map((item) => (
          <li key={item.slice(0, 40)}>{item}</li>
        ))}
      </ul>
    );
  }

  return (
    <p key={key} className="text-base leading-relaxed text-foreground">
      {trimmed}
    </p>
  );
}

export function BlogArticleBody({ content }: { content: string }) {
  const blocks = content.split("\n\n").filter((b) => b.trim().length > 0);

  return (
    <div className="mx-auto mt-8 max-w-3xl space-y-4">
      {blocks.map((block, index) => renderBlock(block, `block-${index}`))}
    </div>
  );
}