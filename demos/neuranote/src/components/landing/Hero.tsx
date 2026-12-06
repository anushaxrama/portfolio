import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, FileText, Network, RefreshCw, Check } from "lucide-react";

export const Hero = () => (
  <section className="neura-hero relative overflow-hidden">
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


    <div className="neura-hero-grid relative z-10 max-w-7xl mx-auto px-6">
      <div className="neura-hero-copy">
        <p className="neura-eyebrow"><span /> A LITTLE CLARITY. A LOT OF POSSIBILITY.</p>
        <h1>Make room for<br /><span className="font-display-italic">your next idea.</span></h1>
        <p className="neura-hero-description">Turn scattered thoughts into connected understanding. A calmer space to capture what matters, see the bigger picture, and make learning last.</p>
        <div className="flex flex-wrap items-center gap-3 mt-8">
          <Link to="/dashboard"><Button className="btn-primary"><Sparkles className="w-4 h-4 mr-2" />Open NeuraNote<ArrowRight className="w-4 h-4 ml-3" /></Button></Link>
          <a href="#features" onClick={(event) => { event.preventDefault(); document.getElementById("features")?.scrollIntoView({ behavior: "smooth" }); }} className="neura-text-link">Explore the flow <ArrowRight className="w-4 h-4" /></a>
        </div>
        <p className="neura-hero-footnote"><Check className="w-3.5 h-3.5" /> No sign-up needed <span>·</span> Your notes stay in your browser</p>
      </div>
      <div className="neura-idea-garden" aria-label="Illustration of notes becoming connected ideas and review prompts">
        <div className="neura-garden-orbit neura-garden-orbit-one" aria-hidden="true" />
        <div className="neura-garden-orbit neura-garden-orbit-two" aria-hidden="true" />
        <div className="neura-garden-label"><span /> YOUR IDEAS, FINDING THEIR FLOW</div>
        <svg className="neura-garden-lines" viewBox="0 0 560 560" fill="none" aria-hidden="true"><path d="M180 205 C180 275 390 195 355 310 S180 355 185 425" stroke="#b6a1d7" strokeWidth="1.5" strokeDasharray="5 7" /><circle cx="180" cy="205" r="4" fill="#ab86cb" /><circle cx="185" cy="425" r="4" fill="#ab86cb" /></svg>
        <article className="neura-note-card">
          <div className="neura-card-meta"><span className="neura-card-icon"><FileText size={17} /></span> 01 / CAPTURE <span className="ml-auto">Just now</span></div>
          <h2>Everything starts<br />with a little curiosity.</h2>
          <p>How do the things we learn<br />become the things we remember?</p>
          <div className="neura-note-underline" /><span className="neura-note-tag">Learning journal</span>
        </article>
        <article className="neura-connect-card">
          <div className="neura-card-meta"><Network size={16} /> 02 / CONNECT</div>
          <div className="neura-mini-map"><span className="neura-map-node neura-map-center">Memory</span><i className="neura-map-line neura-map-line-one" /><i className="neura-map-line neura-map-line-two" /><span className="neura-map-node neura-map-left">Meaning</span><span className="neura-map-node neura-map-right">Practice</span></div>
          <p>A new perspective, connected.</p>
        </article>
        <article className="neura-recall-card">
          <div className="neura-card-meta"><RefreshCw size={16} /> 03 / REMEMBER</div>
          <h3>Make it yours.</h3><p>Explain it in your own words.<br />One small moment of recall.</p>
          <Link to="/review" className="neura-review-link">Find your review <ArrowRight size={15} /></Link>
        </article>
        <span className="neura-garden-spark neura-garden-spark-one" aria-hidden="true">✳</span>
        <span className="neura-garden-spark neura-garden-spark-two" aria-hidden="true">✧</span>
        <p className="neura-garden-caption font-display-italic">From a passing thought to a lasting connection.</p>
      </div>
    </div>
    <div className="neura-hero-bottom"><span>A gentler rhythm for a curious mind.</span><a href="#features" onClick={(event) => { event.preventDefault(); document.getElementById("features")?.scrollIntoView({ behavior: "smooth" }); }}>Discover how it works ↓</a></div>
  </section>
);
