"use client";

import { Square3Stack3DIcon } from "@heroicons/react/24/solid";

import { useData } from "@/app/_contexts/DataContext";
import { COLORS_ORDER } from "@/app/_lib/constants";
import Card from "@/app/_ui/Card";
import Heading from "@/app/_ui/Heading";

const completedDotClasses: Record<string, string> = {
  red: "bg-red",
  yellow: "bg-yellow",
  green: "bg-green",
  blue: "bg-blue",
};

export default function AllPhases() {
  const {
    settings: { phases, phaseOrderChoice },
    standings,
  } = useData();

  const currentPhase = standings.reduce((max, standing) => {
    return standing.currentPhase > max ? standing.currentPhase : max;
  }, 0);

  const lowestCurrentPhase = standings.reduce((min, standing) => {
    return standing.currentPhase < min ? standing.currentPhase : min;
  }, 11);

  const finishedPhases = phases
    .filter((phase) => phase.number < lowestCurrentPhase)
    .map((phase) => phase.number);

  return (
    <Card>
      <Heading as="h3">
        <Square3Stack3DIcon className="icon-square" />
        Alle fasen
      </Heading>
      <ul className={`${phases.length > 5 ? "columns-2" : ""}`}>
        {phases.map((phase) => {
          if (phaseOrderChoice === "free-choice") {
            return (
              <li
                key={phase.number}
                className="inline-flex w-full flex-col gap-1 rounded-xl bg-stone-100 px-5 py-3 not-last:mb-4"
              >
                <span className="font-medium">Fase {phase.number}</span>
                <span className="text-sm text-stone-500">{phase.value}</span>
                <div className="mt-1 flex gap-1">
                  {standings.map((standing, i) => {
                    const color = COLORS_ORDER[i % COLORS_ORDER.length];
                    const completed = standing.completedPhases?.includes(
                      phase.number,
                    );
                    return (
                      <span
                        key={standing.player}
                        className={`size-3 rounded-full ${
                          completed
                            ? (completedDotClasses[color] ?? "bg-stone-300")
                            : "bg-stone-300"
                        }`}
                      />
                    );
                  })}
                </div>
              </li>
            );
          }

          const isActive = phase.number === currentPhase;
          const isFinished = finishedPhases.includes(phase.number);

          return (
            <li
              key={phase.number}
              className={`inline-flex w-full flex-col gap-1 rounded-xl px-5 py-3 not-last:mb-4 ${
                isActive ? "bg-yellow" : "bg-stone-100"
              } ${isFinished ? "opacity-30" : ""}`}
            >
              <span className="font-medium">Fase {phase.number}</span>
              <span className={`text-sm ${isActive ? "" : "text-stone-500"}`}>
                {phase.value}
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
