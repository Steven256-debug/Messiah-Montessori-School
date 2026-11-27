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
  activeButtonClass: string;
}

const ACADEMIC_STAGES: readonly AcademicStage[] = [
  {
    id: "creche",
    number: "01",
    title: "Creche",
    ageRange: "Ages 6 months - 3 years",
    description:
      "A nurturing and safe environment focused on sensory exploration, motor skills, and early language development.",
    environmentLead:
      "Calm infant and toddler rooms scaled to small hands and unhurried daily care.",
    highlights: [
      "Tactile sensory materials that invite curiosity and gentle coordination",
      "Uncluttered floor space supporting gross and fine motor development",
      "Warm spoken language, rhythmic song, and responsive caregiver guidance",
    ],
    surfaceClass: "bg-[#f3f6f4]",
    activeBorderClass: "border-primary",
    titleClass: "text-primary",
    activeButtonClass: "bg-primary text-white",
  },
  {
    id: "nursery",
    number: "02",
    title: "Nursery",
    ageRange: "Ages 3 - 5 years",
    description:
      "Fostering independence and foundational skills in practical life, sensorial, language, and mathematics.",
    environmentLead:
      "Prepared early-childhood classrooms where learners choose purposeful work at their own pace.",
    highlights: [
      "Practical life routines that cultivate concentration, care, and self-reliance",
      "Montessori sensorial apparatus isolating dimension, texture, color, and sound",
      "Phonetic language immersion and concrete numeral work with beads and rods",
    ],
    surfaceClass: "bg-[#edf5ef]",
    activeBorderClass: "border-primary",
    titleClass: "text-primary",
    activeButtonClass: "bg-primary text-white",
  },
  {
    id: "primary",
    number: "03",
    title: "Primary",
    ageRange: "Ages 6 - 11 years",
    description:
      "Guiding primary learners through project-based study, critical inquiry, and a structured core curriculum.",
    environmentLead:
      "Collaborative classrooms connecting hands-on Montessori mastery to structured academic inquiry.",
    highlights: [
      "Project-based investigations across science, geography, and cultural studies",
      "Structured reading, clear writing, and analytical mathematics problem-solving",
      "Guided progression from concrete materials to confident abstract reasoning",
    ],
    surfaceClass: "bg-[#fcf6eb]",
    activeBorderClass: "border-accent",
    titleClass: "text-primary",
    activeButtonClass: "bg-accent text-primary",
  },
  {
    id: "jhs",
    number: "04",
    title: "JHS",
    ageRange: "Ages 12 - 15 years",
    description:
      "Preparing adolescents for the future with advanced studies, leadership opportunities, and character development.",
    environmentLead:
      "Focused adolescent study pairing academic depth with personal accountability and service.",
    highlights: [
      "Advanced core coursework backed by supervised computer lab and science study",
      "Student leadership responsibilities across campus life and peer mentorship",
      "Moral reflection, self-discipline, and steady readiness for senior education",
    ],
    surfaceClass: "bg-[#f4f5f7]",
    activeBorderClass: "border-primary",
    titleClass: "text-primary",
    activeButtonClass: "bg-primary text-white",
  },
];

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
              className={`flex h-full flex-col rounded-3xl border-2 p-7 transition-all duration-300 ${stage.surfaceClass
                } ${isSelected
                  ? `${stage.activeBorderClass} shadow-lg -translate-y-0.5`
                  : "border-stone-200/80 shadow-sm hover:-translate-y-0.5 hover:border-primary/40"
                }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-serif text-lg font-bold text-accent">
                  {stage.number}
                </span>
                <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
                  {stage.ageRange}
                </span>
              </div>

              <h3 className={`mt-4 font-serif text-2xl font-bold ${stage.titleClass}`}>
                {stage.title}
              </h3>

              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-foreground/75 font-light">
                {stage.description}
              </p>

              <div className="mt-6 border-t border-stone-200/70 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedId(stage.id)}
                  aria-expanded={isSelected}
                  aria-controls="stage-focus-panel"
                  className={`inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${isSelected
                    ? stage.activeButtonClass
                    : "border border-stone-200 bg-white text-primary hover:border-primary"
                    }`}
                >
                  <span>{isSelected ? "Showing focus areas" : `Explore ${stage.title}`}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isSelected ? "rotate-180" : ""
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
        className="rounded-3xl border border-stone-200/80 bg-white p-7 shadow-[0_12px_36px_rgba(44,94,67,0.06)] sm:p-10"
      >
        <div className="flex flex-col gap-6 border-b border-stone-200 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
              Stage Focus
            </span>
            <h3 className="mt-1 font-serif text-2xl font-bold text-primary sm:text-3xl">
              {activeStage.title} Learning Focus ({activeStage.ageRange})
            </h3>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-foreground/75 font-light">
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
                  className={`min-h-10 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${isSelected
                    ? "bg-primary text-white shadow-sm"
                    : "border border-stone-200 bg-[#fafaf7] text-foreground/75 hover:border-primary hover:text-primary"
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
              className="flex items-start gap-3 rounded-2xl bg-[#fafaf7] border border-stone-200/60 p-5"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span className="text-[15px] leading-relaxed text-foreground/80 font-light">
                {item}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6">
          <p className="text-sm text-stone-500">
            Day and Boarding enrollment options are guided individually with each family.
          </p>
          <Link
            href="/admissions"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
          >
            <span>See admissions steps</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
