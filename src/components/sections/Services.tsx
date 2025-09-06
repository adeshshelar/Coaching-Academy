import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Trophy, Target, Clock, Star } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: BookOpen,
      title: "Academic Coaching",
      description: "Personalized tutoring for all subjects with proven teaching methodologies and exam preparation strategies.",
      features: ["One-on-one sessions", "Customized curriculum", "Progress tracking"]
    },
    {
      icon: Users,
      title: "Group Classes",
      description: "Interactive group learning sessions that foster collaboration and peer-to-peer learning experiences.",
      features: ["Small batch sizes", "Interactive sessions", "Peer learning"]
    },
    {
      icon: Trophy,
      title: "Competitive Exam Prep",
      description: "Specialized coaching for entrance exams, board exams, and competitive tests with high success rates.",
      features: ["Mock tests", "Strategy sessions", "Time management"]
    },
    {
      icon: Target,
      title: "Goal-Oriented Training",
      description: "Structured programs designed to help you achieve specific academic and career goals effectively.",
      features: ["Goal setting", "Milestone tracking", "Success metrics"]
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Learn at your own pace with flexible timing options that fit your busy lifestyle and commitments.",
      features: ["Evening classes", "Weekend batches", "Online options"]
    },
    {
      icon: Star,
      title: "Excellence Programs",
      description: "Advanced coaching for high-achievers looking to reach the next level of academic performance.",
      features: ["Advanced topics", "Research projects", "Leadership skills"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-primary">Coaching Programs</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Comprehensive learning solutions tailored to your unique needs and learning style, 
            designed to maximize your potential and achieve outstanding results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="group hover:shadow-medium transition-smooth hover:-translate-y-2 border-0 shadow-soft bg-card/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-bounce">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-base mb-6 leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button variant="hero" size="lg" className="text-lg px-8 py-4 h-auto">
            View All Programs
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;