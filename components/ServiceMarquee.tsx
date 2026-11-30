import Link from "next/link";
import { Icon } from "./Icon";
import { allServiceLinks } from "@/lib/services";
import { cx } from "./ui";

const tones = ["bg-mint-tint", "bg-gold-tint", "bg-coral-tint", "bg-sky-tint"];

function Row({ reverse }: { reverse?: boolean }) {
  const items = reverse ? [...allServiceLinks].reverse() : allServiceLinks;
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={cx("marquee flex w-max gap-3 pr-3 group-hover:[animation-play-state:paused]", reverse && "marquee-rev")}>
        {[...items, ...items].map((s, i) => (
          <Link
            key={i}
            href={s.href}
            tabIndex={i >= items.length ? -1 : undefined}
            aria-hidden={i >= items.length ? true : undefined}
            className="flex items-center gap-3 rounded-full border border-line bg-card py-2 pr-5 pl-2 whitespace-nowrap transition-colors hover:border-ink"
          >
            <span className={cx("inline-flex size-9 items-center justify-center rounded-full text-ink", tones[i % 4])}>
              <Icon name={s.icon} size={17} />
            </span>
            <span className="text-[15px] font-semibold">{s.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Two counter-scrolling rows of every service line. Pauses on hover. */
export function ServiceMarquee() {
  return (
    <div className="flex flex-col gap-3 py-10">
      <Row />
      <Row reverse />
    </div>
  );
}
