/** Renders **keyword** markers as bold text. */
export function RichText({ text }: { text: string }) {
  return text.split('**').map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-neutral-900">
        {part}
      </strong>
    ) : (
      part
    ),
  )
}
