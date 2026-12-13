import Image from "next/image";
import Link from "next/link";
import { featuredProjects, otherProjects, type Project } from "@/content/projects";
import { work } from "@/content/site";
import { getLiveStats, type LiveStats } from "@/lib/good-fights";
import { Eyebrow, Section, SectionHeading, TextLink } from "./ui";

export function PhoneFrames({ tall = false }: { tall?: boolean }) {
  // Placeholder frames until real screenshots are added to the project data.
  return (
    <div className="flex items-end justify-center gap-2.5 sm:gap-4" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={`flex w-24 items-center justify-center rounded-3xl border border-dashed border-ink3 bg-bg3 p-3 text-center font-mono text-[11px] tracking-[0.06em] text-ink3 uppercase sm:w-[150px] ${
            i === 1 || tall ? "h-[220px] sm:h-[340px]" : "h-[200px] sm:h-[300px]"
          }`}
        >
          Screenshot
        </div>
      ))}
    </div>
  );
}

function FeaturedShots({ project }: { project: Project }) {
  if (project.screenshots.length === 0) return <PhoneFrames />;
  const phone = project.screenshotKind === "phone";
  return (
    <div className="flex items-end justify-center gap-2.5 sm:gap-4">
      {project.screenshots.map((s) => (
        <Image
          key={s.src}
          src={s.src}
          alt={s.alt}
          width={s.width ?? (phone ? 648 : 900)}
          height={s.height ?? (phone ? 1440 : 560)}
          sizes={phone ? "(min-width: 640px) 150px, 96px" : "(min-width: 640px) 460px, 100vw"}
          className={phone ? "h-auto w-24 rounded-2xl sm:w-[150px]" : "h-auto w-full rounded-xl"}
        />
      ))}
    </div>
  );
}

const fmt = new Intl.NumberFormat("en-CA");

// Rendered on the server, so the time zone is pinned to Ontario rather than left to the build machine.
// e.g. "October 15, 2026 at 1:24 PM EDT".
const stamp = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
  timeZone: "America/Toronto",
});

/** Users, ratings and reviews from the Good Fights API (hourly; see src/lib/good-fights.ts). Users back, fights out (Mike, 2026-10-15). */
function LiveNumbers({ stats }: { stats: LiveStats }) {
  const items = [
    { value: stats.users, label: "users" },
    { value: stats.totalRatings, label: "ratings" },
    { value: stats.reviews, label: "reviews" },
  ];
  return (
    <div className="mb-7">
      <dl className="mx-auto grid max-w-[420px] grid-cols-3 gap-2 sm:mx-0 sm:gap-3">
        {items.map((it) => (
          <div key={it.label} className="min-w-0 rounded-2xl border border-line bg-bg px-1.5 py-4 text-center sm:px-3">
            <dd className="serif mb-1 text-[clamp(17px,5.2vw,30px)] leading-none tabular-nums">{fmt.format(it.value)}</dd>
            <dt className="text-[13px] text-ink3">{it.label}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-2.5 flex items-center justify-center gap-2 text-[13px] text-ink3 sm:justify-start">
        <span
          aria-hidden="true"
          className="live-dot inline-block size-2 shrink-0 rounded-full bg-[#2f9e5b]"
        />
        {stats.live ? "Live from the Good Fights server" : "Last known values from the Good Fights server"}
      </p>
      <p className="mt-1 text-center text-[12px] text-ink3 sm:text-left">
        Updated <time dateTime={stats.updatedAt}>{stamp.format(new Date(stats.updatedAt))}</time>
      </p>
    </div>
  );
}

function Thumb({ project }: { project: Project }) {
  const shot = project.screenshots[0];
  if (shot) {
    return (
      <div className="h-[190px] overflow-hidden rounded-2xl bg-bg2">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width ?? 900}
          height={shot.height ?? 560}
          sizes="(min-width: 768px) 380px, 100vw"
          className="size-full object-cover object-top"
        />
      </div>
    );
  }
  if (project.image?.kind === "logo" || project.image?.kind === "artwork") {
    // Logos sit on a white square, matching the Experience tiles. No blend mode: multiply
    // used to tint their white backgrounds with the beige of the tile behind them.
    const tile = project.image.kind === "logo" ? "bg-white" : "";
    return (
      <div className="flex h-[220px] items-center justify-center rounded-2xl bg-bg2 p-6">
        {/* Fixed square so every logo reads the same size regardless of its own proportions. */}
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={240}
          height={240}
          sizes="160px"
          className={["size-40 rounded-lg object-contain dark:rounded-xl", tile].join(" ")}
        />
      </div>
    );
  }
  return (
    <div
      className="flex h-[190px] items-center justify-center rounded-2xl border border-dashed border-ink3 p-4 text-center font-mono text-[12.5px] tracking-[0.06em] text-ink3 uppercase"
      aria-hidden="true"
    >
      Screenshot - {project.title}
    </div>
  );
}

/** One full-width card per featured project: wordmark tile, summary and screenshots. */
function FeaturedCard({ project: f, stats }: { project: Project; stats: LiveStats | null }) {
  return (
    <div className="mb-7 grid grid-cols-1 items-center gap-7 rounded-3xl bg-bg2 p-7 sm:p-12 lg:grid-cols-2 lg:gap-12">
      {/* The same 2:1 wordmark tile as the Experience section, centred on phones. */}
      <div className="text-center sm:text-left">
        {f.logo && (
          <span
            className="mx-auto mb-[22px] flex h-28 w-56 items-center justify-center rounded-2xl bg-white p-3 sm:mx-0 sm:h-[88px] sm:w-44"
            style={f.logo.bg ? { backgroundColor: f.logo.bg } : undefined}
          >
            <Image src={f.logo.src} alt={`${f.title} logo`} width={400} height={200} sizes="224px" className="h-full w-full object-contain" />
          </span>
        )}
        <h3 className="serif mb-3.5 text-[32px] leading-[1.08] sm:text-[40px]">
          <Link href={`/work/${f.slug}`} className="hover:text-accent">
            {f.title}
          </Link>
        </h3>
        <p className="mb-[22px] text-ink2">{f.summary}</p>
        <p className="mb-7 text-[15px] text-ink3">{f.kind}</p>
        {stats && <LiveNumbers stats={stats} />}
        <TextLink href={`/work/${f.slug}`}>Read the case study</TextLink>
      </div>
      <FeaturedShots project={f} />
    </div>
  );
}

export async function Work() {
  // Only Good Fights has live numbers; fetch them once if it is on the page.
  const stats = featuredProjects.some((p) => p.architecture === "good-fights") ? await getLiveStats() : null;
  return (
    <Section id="work">
      <Eyebrow label={work.eyebrow} readId="work" />
      <SectionHeading intro={work.intro}>{work.heading}</SectionHeading>

      {featuredProjects.map((p) => (
        <FeaturedCard key={p.slug} project={p} stats={p.architecture === "good-fights" ? stats : null} />
      ))}

      {/* Others (none at the moment; the grid renders only when there are some) */}
      {otherProjects.length > 0 && (
      <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
        {otherProjects.map((p) => (
          <article key={p.slug} className="flex flex-col gap-3.5">
            <Link href={`/work/${p.slug}`} aria-hidden="true" tabIndex={-1}>
              <Thumb project={p} />
            </Link>
            <h3 className="serif mt-2 text-2xl leading-[1.15]">
              <Link href={`/work/${p.slug}`} className="hover:text-accent">
                {p.title}
              </Link>
            </h3>
            <p className="text-[16px] text-ink2">{p.summary}</p>
            <div className="flex items-center justify-between gap-4 text-[13px] text-ink3">
              <span>{p.kind}</span>
              <TextLink href={`/work/${p.slug}`} className="text-[15px]">
                Case study
              </TextLink>
            </div>
          </article>
        ))}
      </div>
      )}
    </Section>
  );
}
