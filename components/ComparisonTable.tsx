interface ComparisonTableProps {
  caption: string;
  head: string[];
  /** Première cellule de chaque ligne = intitulé de la ligne. */
  rows: string[][];
}

export default function ComparisonTable({ caption, head, rows }: ComparisonTableProps) {
  return (
    <table className="w-full border-collapse text-left text-base leading-snug max-[359px]:hyphens-auto max-[359px]:text-sm">
      <caption className="pb-3 text-left font-semibold text-ink">{caption}</caption>
      <thead>
        <tr className="border-b-2 border-line text-ink">
          {head.map((label) => (
            <th key={label} scope="col" className="py-2 pr-3 align-bottom font-semibold last:pr-0">{label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...cells]) => (
          <tr key={name} className="border-b border-line">
            <th scope="row" className="py-3 pr-3 align-top font-semibold text-ink">{name}</th>
            {cells.map((cell) => (
              <td key={cell} className="py-3 pr-3 align-top last:pr-0">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
