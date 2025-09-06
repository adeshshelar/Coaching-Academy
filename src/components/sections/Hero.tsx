import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-coaching.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-hero opacity-90 z-10" />
      
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Unlock Your
            <span className="block bg-gradient-to-r from-accent to-primary-glow bg-clip-text text-transparent">
              True Potential
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-100 leading-relaxed max-w-2xl mx-auto">
            Expert coaching and personalized learning programs designed to help you achieve 
            academic excellence and personal growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="hero" 
              size="lg" 
              className="text-lg px-8 py-4 h-auto font-semibold"
            >
              Start Your Journey
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-4 h-auto font-semibold border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
            >
              Learn More
            </Button>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="backdrop-blur-sm bg-white/10 p-6 rounded-lg shadow-soft">
              <div className="text-3xl font-bold text-accent mb-2">500+</div>
              <div className="text-gray-200">Students Coached</div>
            </div>
            <div className="backdrop-blur-sm bg-white/10 p-6 rounded-lg shadow-soft">
              <div className="text-3xl font-bold text-accent mb-2">95%</div>
              <div className="text-gray-200">Success Rate</div>
            </div>
            <div className="backdrop-blur-sm bg-white/10 p-6 rounded-lg shadow-soft">
              <div className="text-3xl font-bold text-accent mb-2">10+</div>
              <div className="text-gray-200">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;