"use client";

import { useState } from "react";

import { useData } from "@/app/_contexts/DataContext";
import { COLORS_ORDER, PHASE_COMPLETED_CHOICES } from "@/app/_lib/constants";
import { type ColorVariant } from "@/app/_lib/types";
import Card from "@/app/_ui/Card";
import Heading from "@/app/_ui/Heading";
import Input from "@/app/_ui/Input";
import RadioGroup from "@/app/_ui/RadioGroup";

type AddPlayerPointsProps = {
  player: {
    number: number;
    name: string;
  };
};

export default function AddPlayerPoints({ player }: AddPlayerPointsProps) {
  const {
    standings,
    settings: { phases, phaseOrderChoice },
    addRoundScore,
  } = useData();

  const [phaseCompleted, setPhaseCompleted] = useState("no");
  const [points, setPoints] = useState(0);
  const [selectedPhase, setSelectedPhase] = useState(0);

  const standing = standings.find((s) => s.player === player.number)!;
  const availablePhases =
    phaseOrderChoice === "free-choice"
      ? phases.filter((p) => !standing.completedPhases?.includes(p.number))
      : [];

  const color = COLORS_ORDER[
    (player.number - 1) % COLORS_ORDER.length
  ] as ColorVariant;

  const updateRoundScore = (
    completed: string,
    points: number,
    phase: number,
  ) => {
    addRoundScore({
      player: player.number,
      phaseCompleted: completed === "yes",
      phase: phaseOrderChoice === "free-choice" ? phase : standing.currentPhase,
      points: points,
    });
  };

  const handleOnChangePhaseCompleted = (value: string) => {
    setPhaseCompleted(value);
    updateRoundScore(value, points, selectedPhase);
  };

  const handleOnChangePoints = (value: string) => {
    setPoints(Number(value));
    updateRoundScore(phaseCompleted, Number(value), selectedPhase);
  };

  const handleOnChangePhase = (value: string) => {
    const phase = Number(value);
    setSelectedPhase(phase);
    updateRoundScore(phaseCompleted, points, phase);
  };

  return (
    <Card className="flex flex-col">
      <Heading as="h3">{player.name}</Heading>
      <div className="auto-grid [--min-column:200px]">
        <fieldset>
          <legend className="mb-1 font-medium">Fase behaald?</legend>
          <RadioGroup
            choices={PHASE_COMPLETED_CHOICES}
            handleOnChange={handleOnChangePhaseCompleted}
            name={`phase-completed-${player.number}`}
            selectedValue={phaseCompleted}
            variant={color}
          />
        </fieldset>

        {phaseOrderChoice === "free-choice" && phaseCompleted === "yes" && (
          <fieldset>
            <legend className="mb-1 font-medium">Welke fase?</legend>
            <RadioGroup
              choices={availablePhases.map((p) => ({
                value: String(p.number),
                label: `Fase ${p.number}`,
              }))}
              handleOnChange={handleOnChangePhase}
              name={`phase-select-${player.number}`}
              selectedValue={String(selectedPhase)}
              variant={color}
            />
          </fieldset>
        )}

        <Input
          handleOnChange={handleOnChangePoints}
          id={`points-player-${player.number}`}
          label="Punten"
          placeholder="Vul het aantal punten in..."
          type="number"
          value={points}
        />
      </div>
    </Card>
  );
}
