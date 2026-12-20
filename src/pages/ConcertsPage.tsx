import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MISSED,
  SEEN,
  TICKET_VENDORS,
  UPCOMING,
  type Show,
} from "../data/concerts";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const yearOf = (show: Show) => show.date.slice(0, 4);

/** Month-only dates sort as the end of their month. */
const sortKey = (show: Show) =>
  show.date.length === 7 ? `${show.date}-31` : show.date;

function dateLabel(show: Show) {
  const [, month, day] = show.date.split("-");
  const name = MONTHS[Number(month) - 1];
  return day ? `${name} ${Number(day)}` : name;
}

function joinNames(names: string[]) {
  if (names.length < 3) return names.join(" and ");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

function tally(values: string[]) {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  );
}

const upcoming = [...UPCOMING].sort((a, b) =>
  sortKey(a).localeCompare(sortKey(b))
);
const seen = [...SEEN].sort((a, b) => sortKey(b).localeCompare(sortKey(a)));

const years = tally(seen.map(yearOf))
  .map(([year]) => year)
  .sort((a, b) => b.localeCompare(a));

const upcomingYears = [...new Set(upcoming.map(yearOf))];

const mostSeen = tally(
  seen.flatMap((show) => [...show.artists, ...(show.support ?? [])])
).filter(([, count]) => count >= 3);

const topVenues = tally(
  seen.filter((show) => !show.city).map((show) => show.venue)
).slice(0, 3);

const busiestYears = tally(seen.map(yearOf)).slice(0, 3);

const cities = [
  "Calgary",
  ...new Set(seen.flatMap((show) => (show.city ? [show.city] : []))),
];

const HEADLINE = [
  { value: seen.length, label: "seen" },
  { value: upcoming.length, label: "booked" },
  { value: seen.length + upcoming.length, label: "total" },
];

function ShowRow({ show, withYear }: { show: Show; withYear?: boolean }) {
  const place = [show.venue, show.city, show.note].filter(Boolean).join(", ");

  return (
    <li className="flex gap-4 border-b border-forest-surface py-3 last:border-b-0">
      <span className="w-16 shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-stone">
        {dateLabel(show)}
        {withYear && (
          <span className="block text-xs font-normal">{yearOf(show)}</span>
        )}
      </span>
      <div className="min-w-0">
        <p className="font-bold leading-snug text-moonlight">
          {show.artists.join(", ")}
          {show.support && (
            <span className="font-normal text-silver">
              {" "}
              with {joinNames(show.support)}
            </span>
          )}
          {show.tour && (
            <span className="font-normal text-silver"> {show.tour}</span>
          )}
        </p>
        <p className="mt-0.5 text-sm text-stone">{place}</p>
      </div>
    </li>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-bold uppercase tracking-widest text-frost">
      {children}
    </h2>
  );
}

function StatCard({
  value,
  title,
  detail,
}: {
  value: number;
  title: string;
  detail: string;
}) {
  return (
    <div className="rounded-lg border border-forest-surface bg-deep-night/50 p-5">
      <p className="text-3xl font-extrabold leading-none text-ember">{value}</p>
      <p className="mt-2 text-sm font-bold text-moonlight">{title}</p>
      <p className="mt-1 text-sm text-stone">{detail}</p>
    </div>
  );
}

export default function ConcertsPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Concerts I've seen | Shane Schmaltz";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="min-h-screen bg-alpine-black pt-24 pb-16">
      <div className="mx-auto max-w-2xl px-6">
        <div className="mb-4">
          <Link
            to="/personal"
            className="text-sm text-stone transition-colors hover:text-frost"
          >
            ← Beyond the Code
          </Link>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-moonlight sm:text-5xl">
          Concerts I've seen
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-silver">
          Every show since Taylor Swift in 2011, pieced together from order
          emails, ticket vendor histories, calendar entries and photos.
        </p>

        <dl className="mt-8 flex gap-10">
          {HEADLINE.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-stone">{stat.label}</dt>
              <dd className="text-4xl font-extrabold leading-none text-ember">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        {upcoming.length > 0 && (
          <section className="mt-12 rounded-lg border border-forest-surface bg-deep-night/50 px-5 pt-5 pb-2">
            <SectionLabel>
              Coming up
              {upcomingYears.length === 1 && `, ${upcomingYears[0]}`}
            </SectionLabel>
            <ul className="mt-2">
              {upcoming.map((show) => (
                <ShowRow
                  key={show.date + show.artists[0]}
                  show={show}
                  withYear={upcomingYears.length > 1}
                />
              ))}
            </ul>
          </section>
        )}

        {years.map((year) => (
          <section key={year} className="mt-10">
            <SectionLabel>{year}</SectionLabel>
            <ul className="mt-2">
              {seen
                .filter((show) => yearOf(show) === year)
                .map((show) => (
                  <ShowRow key={show.date + show.artists[0]} show={show} />
                ))}
            </ul>
          </section>
        ))}

        <section className="mt-14">
          <SectionLabel>Tallies</SectionLabel>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-forest-surface bg-deep-night/50 p-5 sm:col-span-2">
              <p className="text-sm font-bold text-moonlight">Most seen</p>
              <ul className="mt-2">
                {mostSeen.map(([artist, count]) => (
                  <li
                    key={artist}
                    className="flex justify-between border-t border-forest-surface py-2 text-silver"
                  >
                    {artist}
                    <span className="font-bold tabular-nums text-ember">
                      {count}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <StatCard
              value={topVenues[0][1]}
              title={topVenues[0][0]}
              detail={`Top venue. ${topVenues
                .slice(1)
                .map(([venue, count]) => `${venue} ${count}`)
                .join(", ")}`}
            />
            <StatCard
              value={busiestYears[0][1]}
              title={`shows in ${busiestYears[0][0]}`}
              detail={`Busiest year. ${busiestYears
                .slice(1)
                .map(([year, count]) => `${year} had ${count}`)
                .join(", ")}`}
            />
            <StatCard
              value={TICKET_VENDORS.total}
              title="ticket vendors"
              detail={`${TICKET_VENDORS.defunct} of them no longer exist`}
            />
            <StatCard
              value={cities.length}
              title="cities"
              detail={cities.join(", ")}
            />
          </div>
        </section>

        <section className="mt-14">
          <SectionLabel>Bought, never happened</SectionLabel>
          <ul className="mt-3 space-y-1.5 text-sm text-stone">
            {MISSED.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <p className="mt-12 text-xs text-stone">
          Calgary unless noted. Stampede and festival sets without a known
          night are listed by month.
        </p>
      </div>
    </div>
  );
}
