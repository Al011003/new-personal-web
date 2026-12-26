import { currentWork } from "@/lib/data";

/**
 * Hero panel for the current employer: full logo lockup, role, and the
 * warehouse layers data moves through every day.
 */
export default function CurrentWork() {
  return (
    <a
      href="#experience"
      className="group block w-full max-w-[440px] rounded-[22px] bg-white text-left shadow-[0_24px_60px_-28px_rgba(30,47,79,0.35)] transition-shadow duration-300 hover:shadow-[0_30px_70px_-24px_rgba(30,47,79,0.5)]"
    >
      <div className="px-5 pt-6 pb-5">
        <img
          src={currentWork.logo}
          alt={currentWork.companyFull}
          width={2222}
          height={721}
          className="w-full h-auto"
        />
      </div>

      <div className="rounded-[22px] bg-navy px-7 pt-6 pb-6 text-white">
        <p className="text-[13px] text-white/70">{currentWork.status}</p>
        <p className="font-display text-[34px] font-semibold leading-tight">
          {currentWork.role}
        </p>
        <p className="mt-1 text-[13px] leading-relaxed text-white/70">
          {currentWork.unit}
        </p>

        <div className="relative mt-6" aria-hidden="true">
          <div className="absolute left-[5px] right-[5px] top-[5px] h-[2px] bg-white/20" />
          <div className="pipeline-run absolute left-[5px] right-[5px] top-[5px] h-[2px]" />
          <ol className="relative flex justify-between">
            {currentWork.layers.map((layer, i) => (
              <li
                key={layer}
                className={`flex flex-col gap-2 text-[12px] text-white/80 ${
                  i === 0
                    ? "items-start"
                    : i === currentWork.layers.length - 1
                      ? "items-end"
                      : "items-center"
                }`}
              >
                <span
                  className="pipeline-node h-3 w-3 rounded-full bg-white"
                  style={{ animationDelay: `${i * 0.9}s` }}
                />
                {layer}
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-6 text-[13px] font-medium underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-white">
          See what I do there
        </p>
      </div>
    </a>
  );
}
