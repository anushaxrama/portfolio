import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

export const Hero = () => {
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

          <Link to="/concept-map" className="nn-concept-visual" aria-label="Explore the NeuraNote concept map">
            <svg viewBox="0 0 560 520" role="img" aria-labelledby="nn-map-title">
              <title id="nn-map-title">Ideas, memory, connections, and recall connected through learning</title>
              <defs>
                <radialGradient id="nn-map-lavender" cx="35%" cy="25%" r="80%"><stop stopColor="#f3eaff" /><stop offset="1" stopColor="#d5c1ee" /></radialGradient>
                <radialGradient id="nn-map-pink" cx="30%" cy="20%" r="85%"><stop stopColor="#fff0f7" /><stop offset="1" stopColor="#edcbdc" /></radialGradient>
                <radialGradient id="nn-map-mint" cx="30%" cy="20%" r="85%"><stop stopColor="#effaf4" /><stop offset="1" stopColor="#cce5da" /></radialGradient>
                <radialGradient id="nn-map-peach" cx="30%" cy="20%" r="85%"><stop stopColor="#fff5e9" /><stop offset="1" stopColor="#ecd9c9" /></radialGradient>
              </defs>
              <g fill="none" stroke="#b59bc9" strokeWidth="1.2" strokeOpacity=".6">
                <path d="M105 115 C135 230 215 125 280 260" />
                <path d="M280 260 C365 270 345 130 450 150" />
                <path d="M280 260 C390 290 335 400 440 410" />
                <path d="M280 260 C255 380 155 290 100 385" />
                <path d="M105 115 C235 25 415 40 450 150" strokeOpacity=".3" />
                <path d="M100 385 C170 490 350 490 440 410" strokeOpacity=".3" />
              </g>
              <g className="nn-map-dots" fill="#b49bc7">
                <circle cx="169" cy="180" r="3" /><circle cx="378" cy="186" r="3" />
                <circle cx="351" cy="339" r="3" /><circle cx="183" cy="333" r="3" />
                <circle cx="273" cy="69" r="2.5" opacity=".6" /><circle cx="262" cy="455" r="2.5" opacity=".6" />
              </g>
              <g className="nn-map-nodes">
                <circle cx="105" cy="115" r="45" fill="url(#nn-map-pink)" />
                <circle cx="450" cy="150" r="53" fill="url(#nn-map-mint)" />
                <circle cx="440" cy="410" r="46" fill="url(#nn-map-peach)" />
                <circle cx="100" cy="385" r="58" fill="url(#nn-map-lavender)" opacity=".8" />
                <circle cx="280" cy="260" r="73" fill="url(#nn-map-lavender)" />
              </g>
              <g textAnchor="middle" dominantBaseline="central" className="nn-map-labels">
                <text x="105" y="115">Ideas</text><text x="450" y="150">Memory</text>
                <text x="440" y="410">Recall</text><text x="100" y="385">Connections</text>
                <text x="280" y="260" className="nn-map-center">Learning</text>
              </g>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};
