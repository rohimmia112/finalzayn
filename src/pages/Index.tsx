import { useState, useRef } from "react";
import DubaiClock from "@/components/DubaiClock";
import ScrollProgress from "@/components/ScrollProgress";
import WeatherWidget from "@/components/WeatherWidget";
import MarketingQuote from "@/components/MarketingQuote";
import VisitorCounter from "@/components/VisitorCounter";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { toast } = useToast();
  const pressTimer = useRef<NodeJS.Timeout | null>(null);

  const handlePressStart = () => {
    pressTimer.current = setTimeout(() => {
      navigator.clipboard.writeText("zaynrahmanonline@gmail.com");
      toast({
        description: "Email copied to clipboard!",
      });
    }, 1000);
  };

  const handlePressEnd = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  };
  return (
    <main className="min-h-screen bg-background text-foreground fade-in">
      <ScrollProgress />
      
      <div className="container mx-auto px-6 py-16 md:py-24 max-w-4xl">
        
        {/* Top Widgets */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <DubaiClock />
          <WeatherWidget />
        </div>

        {/* Marketing Quote */}
        <MarketingQuote />
        
        {/* Hero Section */}
        <section className="mb-32 md:mb-40">
          <h1 className="font-display text-7xl md:text-9xl mb-8 tracking-wide premium-text font-light">
            Zayn
          </h1>
          <p className="text-lg md:text-xl text-secondary font-light tracking-wide opacity-80">
            Discreet Excellence in Website Creation & Social Media Management.
          </p>
        </section>

        {/* Stats Section */}
        <section className="mb-32 md:mb-40 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          <div>
            <div className="font-display text-4xl md:text-5xl mb-2 tracking-tight">9+</div>
            <p className="text-secondary text-sm tracking-wide">Years Experience</p>
          </div>
          <div>
            <div className="font-display text-4xl md:text-5xl mb-2 tracking-tight">100+</div>
            <p className="text-secondary text-sm tracking-wide">Projects Delivered</p>
          </div>
          <div>
            <div className="font-display text-4xl md:text-5xl mb-2 tracking-tight">50+</div>
            <p className="text-secondary text-sm tracking-wide">Global Clients</p>
          </div>
          <div>
            <div className="font-display text-4xl md:text-5xl mb-2 tracking-tight">24/7</div>
            <p className="text-secondary text-sm tracking-wide">Support</p>
          </div>
        </section>

        {/* Services Section */}
        <section className="mb-32 md:mb-40">
          <h2 className="font-display text-3xl md:text-4xl mb-12 tracking-tight">
            What We Provide
          </h2>
          <div className="space-y-8 text-lg md:text-xl font-light">
            <div>
              <h3 className="text-primary mb-2 font-normal">Bespoke Website Design</h3>
              <p className="text-secondary">Built for precision and performance.</p>
            </div>
            <div>
              <h3 className="text-primary mb-2 font-normal">Social Media Management</h3>
              <p className="text-secondary">
                Strategic content creation and audience engagement.
              </p>
            </div>
            <div>
              <h3 className="text-primary mb-2 font-normal">Strategic Promotion</h3>
              <p className="text-secondary">Quiet, effective, and lasting impact.</p>
            </div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="mb-32 md:mb-40">
          <h2 className="font-display text-3xl md:text-4xl mb-12 tracking-tight text-center">
            Trusted By
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 items-center justify-items-center">
            <div className="text-muted text-xl font-light">PRO-VIGIL</div>
            <div className="text-muted text-xl font-light">Bloomenergy</div>
            <div className="text-muted text-xl font-light">fabric</div>
            <div className="text-muted text-xl font-light">TOOLWATCH</div>
            <div className="text-muted text-xl font-light">Model N</div>
          </div>
        </section>

        {/* Contact Section */}
        <section>
          <h2 className="font-display text-3xl md:text-4xl mb-8 tracking-tight">
            Connect With Us
          </h2>
          <p className="text-xl md:text-2xl text-secondary font-light mb-6">
            When you're ready, we're here.
          </p>
          <a
            href="mailto:zaynrahmanonline@gmail.com"
            className="inline-block text-lg md:text-xl text-primary hover:text-secondary transition-all duration-300 px-8 py-4 border border-primary hover:bg-primary hover:text-primary-foreground"
            onMouseDown={handlePressStart}
            onMouseUp={handlePressEnd}
            onMouseLeave={handlePressEnd}
            onTouchStart={handlePressStart}
            onTouchEnd={handlePressEnd}
          >
            zaynrahmanonline@gmail.com
          </a>
        </section>

        {/* Visitor Counter */}
        <VisitorCounter />
      </div>
    </main>
  );
};

export default Index;
