import Link from "next/link";
import { projects } from "@/lib/projects";

/** Client sites whose first screen still reads well at card size. */
const HERO_WORK_SLUGS = ["salwa-real-estate", "block-a1", "fluid-fill-matic"];

/** Real client websites, shown inside the opening screen of the homepage. */
export default function HeroWork() {
  const items = HERO_WORK_SLUGS.map((slug) =>
    projects.find((project) => project.slug === slug)
  ).filter((project) => project !== undefined);

  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-6">
      {items.map((project, index) => (
        <li key={project.slug} className={index === 0 ? "max-sm:col-span-2" : ""}>
          <Link
            href={`/portfolio/${project.slug}`}
            prefetch={false}
            className="group block rounded-[12px] sm:rounded-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] focus-visible:ring-offset-4"
          >
            <span className="block aspect-[16/10] overflow-hidden rounded-[12px] sm:rounded-[16px] border border-[#d9d9dd] bg-[#eeece7] transition-[border-color,box-shadow] duration-200 group-hover:border-[#17171c] group-hover:shadow-[0_14px_34px_rgba(23,23,28,0.12)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={`${project.title} website homepage`}
                width={1280}
                height={800}
                fetchPriority={index === 0 ? "high" : "auto"}
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </span>
            <span className="mt-3 block text-left font-sans">
              <span className="block text-sm font-medium text-[#17171c]">
                {project.title}
              </span>
              <span className="mt-0.5 hidden text-[13px] leading-snug text-[#616161] sm:block">
                {project.clientIndustry}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
