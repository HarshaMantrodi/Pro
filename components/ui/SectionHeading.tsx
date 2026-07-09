import Reveal from "./Reveal";
import clsx from "clsx";

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  dark = false,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  dark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div
      className={clsx(
        "mb-16 flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left"
      )}
    >
      <Reveal>
        <span className={clsx("eyebrow", dark && "eyebrow-dark")}>{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2
          className={clsx(
            "max-w-3xl text-4xl font-bold md:text-5xl",
            dark ? "text-white" : "text-navy"
          )}
        >
          {title}{" "}
          {highlight && <span className="text-gradient">{highlight}</span>}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.2}>
          <p className={clsx("max-w-2xl text-lg", dark ? "text-blue-100/70" : "text-muted")}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
