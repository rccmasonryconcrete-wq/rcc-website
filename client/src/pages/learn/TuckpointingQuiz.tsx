import { useState } from "react";
import { Link } from "wouter";
import { RotateCcw, ArrowRight, CheckCircle2 } from "lucide-react";
import LearnLayout, { UrgencyBadge } from "@/components/learn/LearnLayout";
import { getLearnTool } from "@shared/learnTools";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";

interface Q { q: string; help: string; options: { label: string; points: number }[] }

const questions: Q[] = [
  {
    q: "How old is the brick building (or the last tuckpointing job)?",
    help: "Mortar typically lasts about 20–30 years in Northern Illinois before it needs attention.",
    options: [
      { label: "Under 15 years", points: 0 },
      { label: "15–30 years", points: 2 },
      { label: "30+ years / I don't know", points: 3 },
    ],
  },
  {
    q: "Scratch a mortar joint with a key. What happens?",
    help: "Healthy mortar is hard. Sandy or crumbly mortar has lost its strength.",
    options: [
      { label: "Barely scratches — it's hard", points: 0 },
      { label: "Some sand comes out", points: 2 },
      { label: "It crumbles or there's already a gap", points: 4 },
    ],
  },
  {
    q: "Look at the joints from a few feet away. Are they flush with the brick?",
    help: "Joints that are sunken more than about 1/4\" let water sit in the wall.",
    options: [
      { label: "Yes, flush and even", points: 0 },
      { label: "Slightly recessed in spots", points: 1 },
      { label: "Clearly sunken or missing in areas", points: 3 },
    ],
  },
  {
    q: "Any signs of water inside? (damp basement walls, stains near windows, peeling paint on brick-side walls)",
    help: "Failed mortar is one of the most common ways water gets through a brick wall.",
    options: [
      { label: "No", points: 0 },
      { label: "Not sure / small spots", points: 1 },
      { label: "Yes", points: 3 },
    ],
  },
  {
    q: "Do you see any cracked, loose or flaking bricks?",
    help: "Damaged brick usually means water has been getting in for a while.",
    options: [
      { label: "No", points: 0 },
      { label: "A few", points: 2 },
      { label: "Many, or a crack running through the wall", points: 4 },
    ],
  },
];

const MAX = questions.reduce((sum, q) => sum + Math.max(...q.options.map((o) => o.points)), 0);

function verdict(score: number) {
  if (score <= 4) return {
    level: "watch" as const,
    title: "Your mortar sounds healthy",
    body: "No tuckpointing needed right now. Re-check every spring — especially chimneys, parapets and the side of the house that takes the most weather.",
  };
  if (score <= 10) return {
    level: "soon" as const,
    title: "Spot tuckpointing in the next year or two",
    body: "You're in the window where repointing problem areas is affordable. Waiting usually turns joint repair into brick replacement.",
  };
  return {
    level: "now" as const,
    title: "Schedule an inspection this season",
    body: "Several signs point to mortar failure and possible water damage. A pro should look at it before the next freeze-thaw season.",
  };
}

export default function TuckpointingQuiz() {
  const tool = getLearnTool("tuckpointing-quiz")!;
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step >= questions.length;
  const score = answers.reduce((a, b) => a + b, 0);
  const v = verdict(score);

  return (
    <LearnLayout
      tool={tool}
      intro={<>Grab your house keys and step outside. Five quick questions and you'll know whether your brick needs tuckpointing <strong>now, soon, or not at all</strong>.</>}
    >
      <div className="max-w-2xl mx-auto">
        <div className="h-2 rounded-full bg-slate-100 mb-8 overflow-hidden" aria-hidden="true">
          <div className="h-full bg-primary transition-all duration-500" style={{ width: `${(Math.min(step, questions.length) / questions.length) * 100}%` }} />
        </div>

        {!done ? (
          <div className="rounded-2xl border border-slate-200 shadow-lg p-6 md:p-8 bg-white" data-testid="quiz-question">
            <p className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Question {step + 1} of {questions.length}</p>
            <h2 className="text-2xl font-black text-slate-900 font-heading mb-2">{questions[step].q}</h2>
            <p className="text-slate-500 mb-6">{questions[step].help}</p>
            <div className="grid gap-3">
              {questions[step].options.map((o) => (
                <button
                  key={o.label}
                  type="button"
                  onClick={() => setAnswers([...answers, o.points])}
                  className="text-left px-5 py-4 rounded-xl border-2 border-slate-200 font-semibold text-slate-800 hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  {o.label}
                </button>
              ))}
            </div>
            {step > 0 && (
              <button type="button" onClick={() => setAnswers(answers.slice(0, -1))} className="mt-5 text-sm text-slate-500 hover:text-primary">
                ← Back
              </button>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 shadow-lg p-6 md:p-8 bg-white text-center" aria-live="polite" data-testid="quiz-result">
            <CheckCircle2 className="h-12 w-12 text-primary mx-auto mb-3" />
            <UrgencyBadge level={v.level} />
            <h2 className="text-3xl font-black text-slate-900 font-heading mt-3 mb-3">{v.title}</h2>
            <p className="text-slate-600 text-lg mb-2">{v.body}</p>
            <p className="text-sm text-slate-400 mb-6">Score: {score} of {MAX}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {v.level !== "watch" && (
                <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-primary text-white font-bold hover:bg-primary/90">
                  Book a free inspection <ArrowRight className="h-4 w-4" />
                </a>
              )}
              <Link href="/learn/brick-doctor" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md border-2 border-slate-200 font-bold text-slate-800 hover:border-primary">
                Try the Brick Doctor
              </Link>
              <button type="button" onClick={() => setAnswers([])} className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md text-slate-600 font-bold hover:text-primary">
                <RotateCcw className="h-4 w-4" /> Retake
              </button>
            </div>
          </div>
        )}
      </div>
    </LearnLayout>
  );
}
