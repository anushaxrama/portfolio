import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

export const Hero = () => {
  const [preview, setPreview] = useState<"note" | "recall">("note");
  const [revealed, setRevealed] = useState(false);
  return (
    <section className="nn-color-hero relative overflow-hidden">

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-6">
        <div className="w-full flex items-center">
          {/* Logo - at far left */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-400 to-pink-400 flex items-center justify-center shadow-md">
              <div className="w-4 h-4 rounded-full bg-white/90" />
            </div>
            <span className="text-xl font-medium tracking-tight">NeuraNote</span>
          </Link>

          {/* Center nav links - absolutely centered */}
          <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" onClick={(event) => { event.preventDefault(); document.getElementById("features")?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-foreground transition-colors">Features</a>
            <Link to="/science" className="hover:text-foreground transition-colors">Science</Link>
            <Link to="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
          </div>

          {/* Spacer to push CTA to right */}
          <div className="flex-1"></div>

          {/* Right side CTA */}
          <div>
          <Link to="/dashboard">
            <Button variant="outline" size="sm" className="rounded-full px-5 border-foreground/20 hover:bg-foreground hover:text-background">
              Try it Free
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="nn-color-grid relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
          {/* Left - Text */}
          <div className="flex-1 text-center lg:text-left lg:max-w-xl">
            <ScrollReveal delay={100}>
              <p className="font-display-italic text-lg md:text-xl text-muted-foreground mb-6">
          Your Mind, in Perfect Flow.
        </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-medium text-foreground leading-[1.1] mb-6 tracking-tight">
          Think Clearer,<br />
                <span className="font-display-italic">Learn Deeper</span>
        </h1>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p className="text-base md:text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed">
          Take control of your learning with our cognitive note-taking app. Capture ideas,
          connect concepts visually, and build lasting understanding — at your own pace.
        </p>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
          <Link to="/dashboard">
                  <Button className="btn-primary text-base group">
                    <Sparkles className="w-4 h-4 mr-2" />
              Open NeuraNote
              <ArrowRight className="w-5 h-5 ml-1 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <a href="#features" onClick={(event) => { event.preventDefault(); document.getElementById("features")?.scrollIntoView({ behavior: "smooth" }); }}>
                  <Button variant="ghost" size="lg" className="text-muted-foreground hover:text-foreground rounded-full">
              See how it works
            </Button>
          </a>
        </div>
            </ScrollReveal>

            <ScrollReveal delay={500}>
              <p className="mt-10 text-sm text-muted-foreground/70">
          Free to start • No pressure • Your pace, your way
        </p>
            </ScrollReveal>
          </div>

<div className="nn-preview-column">        <div className="nn-notebook">
          <div className="nn-notebook-top"><span>FROM THE NOTEBOOK</span><div className="nn-preview-tabs" role="tablist" aria-label="Notebook preview" onKeyDown={(event) => {
            if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
              event.preventDefault();
              const next = event.key === "Home" ? "note" : event.key === "End" ? "recall" : preview === "note" ? "recall" : "note";
              setPreview(next);
              event.currentTarget.querySelector<HTMLButtonElement>(`#nn-${next}-tab`)?.focus();
            }
          }}><button id="nn-note-tab" tabIndex={preview === "note" ? 0 : -1} role="tab" aria-selected={preview === "note"} aria-controls="nn-preview" onClick={() => setPreview("note")}>Note</button><button id="nn-recall-tab" tabIndex={preview === "recall" ? 0 : -1} role="tab" aria-selected={preview === "recall"} aria-controls="nn-preview" onClick={() => setPreview("recall")}>Recall</button></div></div>
          <div id="nn-preview" role="tabpanel" aria-labelledby={preview === "note" ? "nn-note-tab" : "nn-recall-tab"} className="nn-notebook-page">
            <p className="nn-note-date">Learning journal <span>—</span> 01</p>
            <h2>Why we remember.</h2>
            {preview === "note" ? <>
              <p>Reading something twice can make it feel familiar. But familiarity isn’t the same as understanding.</p>
              <p>When we <mark>recall an idea in our own words</mark>, we begin to see what we know — and what still needs a little attention.</p>
              <p className="nn-handwritten">A question to come back to:</p>
              <blockquote>What can I explain<br />without looking?</blockquote>
            </> : <>
              <p className="nn-recall-label">A moment to reflect</p>
              <blockquote>Why might recalling an idea help more than rereading it?</blockquote>
              <button className="nn-reveal" aria-expanded={revealed} onClick={() => setRevealed(!revealed)}>{revealed ? "Hide the note" : "Compare with the note"} <span aria-hidden="true">{revealed ? "−" : "+"}</span></button>
              {revealed && <p className="nn-recall-answer">Recalling an idea asks us to reconstruct it ourselves. That helps us notice gaps that familiarity alone can hide.</p>}
            </>}
          </div>
          <div className="nn-notebook-bottom"><span>One idea. A few connections.</span><span className="nn-topic">Memory</span><span className="nn-topic">Active recall</span></div>
        </div></div>
</div></div></section>
);
};
