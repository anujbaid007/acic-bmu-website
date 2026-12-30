// Numbers that used to be printed on the client's event pictures, keyed by picture name.
const stats: Record<string, [value: string, label: string][]> = {
  fpae: [["800+", "Applicants"], ["100+", "Shortlisted"], ["10+", "Incubated"]],
  ideathon: [["800+", "Applicants"], ["200+", "Shortlisted"], ["15+", "Incubated"]],
  "hult-prize": [["630+", "Applicants"], ["40+", "Shortlisted"], ["5+", "Incubated"]],
  hackathon: [["970+", "Applicants"], ["135+", "Shortlisted"], ["30+", "Validated ideas"]],
  "entrepreneurship-game": [["20+", "Sessions"], ["2000+", "Participants"]],
  "problem-worth-solving": [["15+", "Sessions"], ["400+", "Participants"]],
  "atl-student-innovator": [["3+", "Bootcamps"], ["100+", "Participants"]],
};

export default function EventStats({ image }: { image?: string }) {
  const rows = stats[image?.split("/").pop()?.replace(".webp", "") ?? ""];
  if (!rows) return null;
  return (
    <dl className="mt-5 pt-4 border-t border-border/60 flex gap-6">
      {rows.map(([value, label]) => (
        <div key={label} className="flex flex-col-reverse justify-end">
          <dt className="text-xs text-text-muted">{label}</dt>
          <dd className="text-lg font-bold text-primary leading-tight">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
