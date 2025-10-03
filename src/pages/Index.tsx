import DubaiClock from "@/components/DubaiClock";
import ScrollProgress from "@/components/ScrollProgress";
import WeatherWidget from "@/components/WeatherWidget";
import MarketingQuote from "@/components/MarketingQuote";
import VisitorCounter from "@/components/VisitorCounter";

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground fade-in">
      <ScrollProgress />
      
      <div className="container mx-auto px-6 py-16 md:py-24 max-w-4xl">
        
        {/* Top Widgets */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <DubaiClock />
          <WeatherWidget />
        </div>

        {/* Certifications */}
        <div className="flex flex-wrap items-center justify-center gap-8 mb-12 pb-8 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="text-sm text-secondary">
              <span className="font-medium text-primary">Google Certified</span>
              <p className="text-xs">Premier Partner</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-sm text-secondary">
              <span className="font-medium text-primary">Coursera Certified</span>
              <p className="text-xs">Digital Marketing</p>
            </div>
          </div>
        </div>

        {/* Marketing Quote */}
        <MarketingQuote />
        
        {/* Hero Section */}
        <section className="mb-32 md:mb-40">
          <h1 className="font-display text-6xl md:text-8xl mb-8 tracking-tight">
            Zayn
          </h1>
          <p className="text-xl md:text-2xl text-secondary font-light tracking-wide">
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
            <div className="text-muted text-xl font-light">Google</div>
            <div className="text-muted text-xl font-light">Microsoft</div>
            <div className="text-muted text-xl font-light">Amazon</div>
            <div className="text-muted text-xl font-light">Meta</div>
            <div className="text-muted text-xl font-light">Apple</div>
            <div className="text-muted text-xl font-light">IBM</div>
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
