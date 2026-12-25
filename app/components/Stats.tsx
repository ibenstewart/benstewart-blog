type StatsProps = {
  items: { value: string; label: string }[];
};

/**
 * A row of big numbers with short labels, for the figures a post rests on.
 * Directory-board styling: a 4px ink rule on top, numerals in cone-deep.
 */
export function Stats({ items }: StatsProps) {
  return (
    <dl className="stats grid grid-cols-4 gap-6 border-t-4 border-ink pt-5 mob:grid-cols-2 mob:gap-x-5 mob:gap-y-6">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse justify-end">
          <dt className="mt-1.5 text-[0.9375rem] leading-[1.35] font-medium text-balance text-body">{item.label}</dt>
          <dd className="font-display text-[3rem] leading-[1] font-bold text-cone-deep tabular-nums mob:text-[2.25rem]">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
