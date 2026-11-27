"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";

type StageId = "creche" | "nursery" | "primary" | "jhs";

interface AcademicStage {
  id: StageId;
  number: string;
  title: string;
  ageRange: string;
  description: string;
  environmentLead: string;
  highlights: readonly string[];
  surfaceClass: string;
  activeBorderClass: string;
  titleClass: string;
}

const ACADEMIC_STAGES: readonly AcademicStage[] = [
  {
    id: "creche",
    number: "01",
    title: "Creche",
    ageRange: "Ages 6 months to 3 years",
    description:
      "A nurturing and safe environment focused on sensory exploration, motor skills, and early language development.",
    environmentLead:
      "Calm infant and toddler rooms scaled to small hands and unhurried daily care.",
    highlights: [
      "Tactile sensory materials that invite curiosity and gentle coordination",
      "Uncluttered floor space supporting gross and fine motor development",
      "Warm spoken language, rhythmic song, and responsive caregiver guidance",
    ],
    surfaceClass: "bg-stage-creche",
    activeBorderClass: "border-primary",
    titleClass: "text-primary",
  },
  {
    id: "nursery",
    number: "02",
    title: "Nursery",
    ageRange: "Ages 3 to 5 years",
    description:
      "Fostering independence and foundational skills in practical life, sensorial, language, and mathematics.",
    environmentLead:
      "Prepared early-childhood classrooms where learners choose purposeful work at their own pace.",
    highlights: [
      "Practical life routines that cultivate concentration, care, and self-reliance",
      "Montessori sensorial apparatus isolating dimension, texture, color, and sound",
      "Phonetic language immersion and concrete numeral work with beads and rods",
    ],
    surfaceClass: "bg-stage-nursery",
    activeBorderClass: "border-primary",
    titleClass: "text-primary",
  },
  {
    id: "primary",
    number: "03",
    title: "Primary",
    ageRange: "Ages 6 to 11 years",
    description:
      "Guiding primary learners through project-based study, critical inquiry, and a structured core curriculum.",
    environmentLead:
      "Collaborative classrooms connecting hands-on Montessori mastery to structured academic inquiry.",
    highlights: [
      "Project-based investigations across science, geography, and cultural studies",
      "Structured reading, clear writing, and analytical mathematics problem-solving",
      "Guided progression from concrete materials to confident abstract reasoning",
    ],
    surfaceClass: "bg-stage-primary",
    activeBorderClass: "border-accent-text",
    titleClass: "text-accent-ink",
  },
  {
    id: "jhs",
    number: "04",
    title: "JHS",
    ageRange: "Ages 12 to 15 years",
    description:
      "Preparing adolescents for the future with advanced studies, leadership opportunities, and character development.",
    environmentLead:
      "Focused adolescent study pairing academic depth with personal accountability and service.",
    highlights: [
      "Advanced core coursework backed by supervised computer lab and science study",
      "Student leadership responsibilities across campus life and peer mentorship",
      "Moral reflection, self-discipline, and steady readiness for senior education",
    ],
    surfaceClass: "bg-stage-jhs",
    activeBorderClass: "border-stage-jhs-ink",
    titleClass: "text-stage-jhs-ink",
  },
];

/**
 * Interactive stage overview keeping all four Montessori academic levels
 * rendered at rest while letting families inspect daily learning highlights.
 */
export function ProgramStages() {
  const [selectedId, setSelectedId] = useState<StageId>("creche");

  const activeStage =
    ACADEMIC_STAGES.find((stage) => stage.id === selectedId) ?? ACADEMIC_STAGES[0];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {ACADEMIC_STAGES.map((stage) => {
          const isSelected = stage.id === activeStage.id;

          return (
            <article
              key={stage.id}
              data-reveal="card"
              className={`flex h-full flex-col rounded-[var(--radius-card)] border-2 p-7 ${
                stage.surfaceClass
              } ${
                isSelected ? stage.activeBorderClass : "border-rule"
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="num font-display text-lg font-bold text-muted">
                  {stage.number}
                </span>
                <span className="text-sm font-semibold text-ink-2">
                  {stage.ageRange}
                </span>
              </div>

              <h3 className={`mt-4 font-display text-2xl font-bold ${stage.titleClass}`}>
                {stage.title}
              </h3>

              <p className="mt-3 flex-1 text-base leading-relaxed text-ink-2">
                {stage.description}
              </p>

              <div className="mt-6 border-t border-rule/70 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedId(stage.id)}
                  aria-expanded={isSelected}
                  aria-controls="stage-focus-panel"
                  className={`inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-[background-color,color,border-color] duration-[var(--dur-short)] ease-[var(--ease-out)] motion-reduce:transition-none ${
                    isSelected
                      ? "bg-accent text-accent-ink shadow-[var(--shadow-card)]"
                      : "border border-rule bg-surface text-primary hover:border-primary hover:bg-paper"
                  }`}
                >
                  <span>{isSelected ? "Showing focus areas" : `Explore ${stage.title}`}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-[var(--dur-short)] motion-reduce:transition-none ${
                      isSelected ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <section
        id="stage-focus-panel"
        aria-live="polite"
        data-reveal="panel"
        className="rounded-[var(--radius-card)] bg-surface p-7 shadow-[var(--shadow-card)] sm:p-10"
      >
        <div className="flex flex-col gap-6 border-b border-rule pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="font-display text-2xl font-bold text-primary sm:text-3xl">
              {activeStage.title} Learning Focus ({activeStage.ageRange})
            </h3>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-2">
              {activeStage.environmentLead}
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Switch academic level"
          >
            {ACADEMIC_STAGES.map((stage) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedId(stage.id)}
                  aria-pressed={isSelected}
                  className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold transition-[background-color,color,border-color] duration-[var(--dur-short)] ease-[var(--ease-out)] motion-reduce:transition-none ${
                    isSelected
                      ? "bg-accent text-accent-ink shadow-[var(--shadow-card)]"
                      : "border border-rule bg-paper text-ink-2 hover:border-primary hover:text-primary"
                  }`}
                >
                  {stage.title}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
          {activeStage.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-[var(--radius-inner)] bg-paper-2 p-5"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span className="text-base leading-relaxed text-ink-2">{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
          <p className="text-sm text-muted">
            Day and Boarding enrollment options are guided individually with each family.
          </p>
          <Link
            href="/admissions"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
          >
            <span>See admissions steps</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-[var(--dur-short)] group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
