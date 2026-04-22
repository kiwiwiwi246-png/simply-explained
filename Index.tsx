import { useEffect, useRef, useState } from "react";
import {
  Sparkles, Send, BookOpen, Briefcase, GraduationCap, Brain,
  Wand2, Quote, ChevronDown, ArrowRight, Type, MessageSquare, Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ExplanationOutput, type Explanation } from "@/components/ExplanationOutput";
import { FollowUpChat } from "@/components/FollowUpChat";

const EXAMPLES = [
  "Explain blockchain",
  "Explain quantum entanglement",
  "Explain this email I just got",
  "What is a mortgage, really?",
  "Explain how vaccines work",
];

const STEPS = [
  { icon: Type, title: "Paste anything", desc: "Drop in a concept, paragraph, or question — short or long, technical or vague." },
  { icon: Wand2, title: "We simplify it", desc: "Our AI breaks it down into plain language with analogies and examples." },
  { icon: MessageSquare, title: "Keep asking", desc: "Tap to make it simpler, get new examples, or chat for follow-ups." },
];

const AUDIENCES = [
  { icon: GraduationCap, title: "Students", desc: "Decode textbooks, lectures, and research papers in seconds." },
  { icon: Briefcase, title: "Professionals", desc: "Understand contracts, jargon-heavy emails, and unfamiliar fields fast." },
  { icon: Brain, title: "Lifelong learners", desc: "Explore ideas at exactly your level — no PhD required." },
];

const TESTIMONIALS = [
  { name: "Maya R.", role: "Med student", quote: "Finally something that explains pharmacology without making me feel dumb." },
  { name: "Daniel K.", role: "Product manager", quote: "I paste in legal clauses and walk away actually understanding them." },
  { name: "Priya S.", role: "Curious human", quote: "It's like a patient friend who knows everything. I use it daily." },
];

const FAQS = [
  { q: "Is it free to use?", a: "Yes — try it instantly without an account. Heavy users may hit usage limits." },
  { q: "What can I paste in?", a: "Anything: a concept, a confusing email, a paragraph from a paper, a question, or even a sentence you don't get." },
  { q: "Will my text be stored?", a: "We don't store your inputs to train models. Conversations stay in your browser session." },
  { q: "How is this different from a chatbot?", a: "We structure every answer the way humans actually learn — a simple version, an analogy, key points, and a real example. Then you can dig deeper." },
];

const Index = () => {
  const [input, setInput] = useState("");
  const [level, setLevel] = useState("10");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Explanation | null>(null);
  const [lastTopic, setLastTopic] = useState("");
  const outRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (data && outRef.current) {
      outRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [data]);

  const explain = async (
    text: string,
    mode: "explain" | "simpler" | "another_example" | "step_by_step" | "regenerate" = "explain",
    overrideLevel?: string
  ) => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const { data: res, error } = await supabase.functions.invoke("explain", {
        body: { input: text, mode, level: overrideLevel ?? level },
      });
      if (error) throw error;
      if ((res as any)?.error) throw new Error((res as any).error);
      setData(res as Explanation);
      if (mode === "explain") setLastTopic(text);
    } catch (e: any) {
      toast.error(e.message || "Couldn't get an explanation");
    } finally {
      setLoading(false);
    }
  };

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    explain(input || lastTopic);
  };

  const onAction = (mode: "simpler" | "another_example" | "step_by_step" | "regenerate") => {
    if (!lastTopic) return;
    explain(lastTopic, mode);
  };

  const onLevel = (l: string) => {
    setLevel(l);
    if (lastTopic) explain(lastTopic, "explain", l);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <nav className="container flex h-16 items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-display text-xl">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </span>
            Explain It Simply
          </a>
          <div className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <a href="#how" className="hover:text-foreground transition-smooth">How it works</a>
            <a href="#who" className="hover:text-foreground transition-smooth">Who it's for</a>
            <a href="#faq" className="hover:text-foreground transition-smooth">FAQ</a>
          </div>
          <Button size="sm" variant="hero" onClick={() => document.getElementById("hero-input")?.focus()}>
            Try it <ArrowRight className="h-4 w-4" />
          </Button>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-hero">
        <div className="container relative py-16 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-soft backdrop-blur animate-fade-up">
              <Zap className="h-3.5 w-3.5 text-accent" />
              AI that meets you exactly where you are
            </div>
            <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-foreground md:text-7xl animate-fade-up">
              Understand <em className="not-italic bg-gradient-primary bg-clip-text text-transparent">anything</em>,<br />
              instantly.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground md:text-lg animate-fade-up" style={{ animationDelay: "100ms" }}>
              Paste a concept, a confusing email, or a question. Get a simple, clear explanation — with an analogy, key points, and a real example.
            </p>

            <form
              onSubmit={submit}
              id="hero-input-form"
              className="mt-10 animate-fade-up"
              style={{ animationDelay: "200ms" }}
            >
              <div className="group relative rounded-3xl border border-border bg-card p-2 shadow-card transition-smooth focus-within:shadow-lift focus-within:border-primary/40">
                <textarea
                  id="hero-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Paste anything you want explained simply…"
                  rows={3}
                  className="w-full resize-none rounded-2xl bg-transparent px-4 py-3 text-base outline-none placeholder:text-muted-foreground"
                  onKeyDown={(e) => {
                    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") submit();
                  }}
                />
                <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-1">
                  <div className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
                    <kbd className="rounded bg-muted px-1.5 py-0.5 text-[10px]">⌘</kbd>
                    <kbd className="rounded bg-muted px-1.5 py-0.5 text-[10px]">↵</kbd>
                    to explain
                  </div>
                  <Button type="submit" variant="hero" size="lg" disabled={loading || !input.trim()}>
                    {loading ? "Thinking…" : (<>Explain this <Send className="h-4 w-4" /></>)}
                  </Button>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                <span className="text-xs text-muted-foreground">Try:</span>
                {EXAMPLES.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => { setInput(ex); explain(ex); }}
                    className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-xs text-foreground/80 backdrop-blur transition-smooth hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* OUTPUT */}
      <div ref={outRef} className="container py-12 md:py-16">
        {loading && !data && <LoadingSkeleton />}
        {data && (
          <>
            <ExplanationOutput
              data={data}
              level={level}
              onLevel={onLevel}
              onAction={onAction}
              loading={loading}
            />
            <FollowUpChat context={lastTopic} level={level} />
          </>
        )}
      </div>

      {/* HOW IT WORKS */}
      <section id="how" className="border-t border-border/60 bg-secondary/40">
        <div className="container py-20">
          <SectionHeading eyebrow="How it works" title="From confused to clear in three steps" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="relative rounded-3xl border border-border bg-card p-7 shadow-card transition-smooth hover:shadow-lift hover:-translate-y-1">
                <div className="absolute -top-3 left-7 rounded-full bg-foreground px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-background">
                  Step {i + 1}
                </div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-1.5 font-display text-xl">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section id="who" className="container py-20">
        <SectionHeading eyebrow="Who it's for" title="Built for anyone who's ever felt lost" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {AUDIENCES.map((a) => (
            <div key={a.title} className="group rounded-3xl border border-border bg-gradient-card p-7 shadow-card transition-smooth hover:shadow-lift hover:-translate-y-1">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent transition-smooth group-hover:scale-110">
                <a.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 font-display text-xl">{a.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-y border-border/60 bg-secondary/40">
        <div className="container py-20">
          <SectionHeading eyebrow="Loved by curious minds" title="Words from real users" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="rounded-3xl border border-border bg-card p-7 shadow-card">
                <Quote className="h-6 w-6 text-primary/50" />
                <blockquote className="mt-3 text-[15px] leading-relaxed text-foreground/90">"{t.quote}"</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold text-foreground">{t.name}</span>
                  <span className="text-muted-foreground"> · {t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container py-20">
        <SectionHeading eyebrow="FAQ" title="Questions, answered simply" />
        <div className="mx-auto mt-10 max-w-2xl divide-y divide-border rounded-3xl border border-border bg-card shadow-card">
          {FAQS.map((f, i) => (
            <button
              key={f.q}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              className="block w-full px-6 py-5 text-left transition-smooth hover:bg-muted/40"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-medium text-foreground">{f.q}</span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </div>
              {openFaq === i && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground animate-fade-up">{f.a}</p>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-primary p-10 text-center shadow-glow md:p-16">
          <BookOpen className="mx-auto h-10 w-10 text-primary-foreground/80" />
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl text-primary-foreground md:text-5xl">
            Stop nodding along. Start understanding.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-primary-foreground/85">
            One paste away from clarity.
          </p>
          <Button
            size="xl"
            variant="default"
            className="mt-8 bg-background text-foreground hover:bg-background/90"
            onClick={() => document.getElementById("hero-input")?.focus()}
          >
            Explain something now <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/60">
        <div className="container flex flex-col items-center justify-between gap-4 py-8 text-sm text-muted-foreground md:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-primary">
              <Sparkles className="h-3 w-3 text-primary-foreground" />
            </span>
            <span>© {new Date().getFullYear()} Explain It Simply</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-foreground transition-smooth">About</a>
            <a href="#" className="hover:text-foreground transition-smooth">Contact</a>
            <a href="#" className="hover:text-foreground transition-smooth">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const SectionHeading = ({ eyebrow, title }: { eyebrow: string; title: string }) => (
  <div className="mx-auto max-w-2xl text-center">
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
    <h2 className="font-display text-3xl leading-tight md:text-5xl">{title}</h2>
  </div>
);

const LoadingSkeleton = () => (
  <div className="grid gap-4 md:grid-cols-2">
    {[0, 1, 2, 3].map((i) => (
      <div key={i} className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <div className="mb-4 h-6 w-40 rounded-lg shimmer" />
        <div className="space-y-2">
          <div className="h-3 w-full rounded shimmer" />
          <div className="h-3 w-11/12 rounded shimmer" />
          <div className="h-3 w-9/12 rounded shimmer" />
        </div>
      </div>
    ))}
  </div>
);

export default Index;
