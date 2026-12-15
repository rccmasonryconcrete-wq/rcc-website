import { Info } from "lucide-react";

export interface QuickAnswerData {
  serviceName: string;
  definition?: string;
  facts: string[];
}

export default function QuickAnswerBlock({ serviceName, definition, facts }: QuickAnswerData) {
  return (
    <section className="bg-blue-50 border-y border-blue-200" data-testid="quick-answer-block">
      <div className="container mx-auto px-4 md:px-6 py-6">
        <div className="flex items-start gap-3 max-w-4xl mx-auto">
          <div className="bg-blue-100 text-blue-700 p-2 rounded-lg shrink-0 mt-0.5">
            <Info className="h-5 w-5" />
          </div>
          <div>
            {definition && (
              <>
                <h2 className="font-bold text-slate-900 text-lg mb-2" data-testid="quick-answer-definition-title">
                  What is {serviceName}?
                </h2>
                <p className="text-slate-700 text-[15px] leading-relaxed mb-4" data-testid="quick-answer-definition">
                  {definition}
                </p>
              </>
            )}
            <h3 className="font-bold text-slate-900 text-base mb-2" data-testid="quick-answer-title">
              {serviceName} — Quick Facts
            </h3>
            <ul className="space-y-1.5">
              {facts.map((fact, i) => (
                <li key={i} className="text-slate-700 text-sm leading-relaxed flex items-start gap-2" data-testid={`quick-fact-${i}`}>
                  <span className="text-blue-500 font-bold mt-px shrink-0">•</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
