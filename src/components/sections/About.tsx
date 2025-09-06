import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, BookOpen, TrendingUp } from "lucide-react";

const About = () => {
  const achievements = [
    {
      icon: Award,
      number: "15+",
      label: "Awards & Recognition",
      description: "Excellence in education"
    },
    {
      icon: Users,
      number: "2000+",
      label: "Happy Students",
      description: "Across all programs"
    },
    {
      icon: BookOpen,
      number: "50+",
      label: "Courses Offered",
      description: "Comprehensive curriculum"
    },
    {
      icon: TrendingUp,
      number: "98%",
      label: "Improvement Rate",
      description: "Student performance"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About Our <span className="text-secondary">Coaching Center</span>
            </h2>
            
            <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
              <p>
                With over a decade of experience in educational excellence, we've been transforming 
                lives through personalized coaching and innovative teaching methodologies. Our mission 
                is to unlock every student's potential and guide them toward academic success.
              </p>
              
              <p>
                We believe that every student is unique, with their own learning style and pace. 
                That's why we've developed a comprehensive approach that combines traditional teaching 
                methods with modern technology and individualized attention.
              </p>
              
              <p>
                Our team of expert educators and mentors are passionate about education and committed 
                to helping students achieve their dreams. From academic support to career guidance, 
                we're here every step of the way.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button variant="secondary" size="lg" className="text-lg px-8 py-4 h-auto">
                Our Story
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 h-auto">
                Meet Our Team
              </Button>
            </div>
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-2 gap-6">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <Card key={index} className="text-center p-6 hover:shadow-medium transition-smooth group border-0 shadow-soft bg-gradient-subtle">
                  <CardContent className="p-0">
                    <div className="w-12 h-12 mx-auto mb-4 bg-gradient-secondary rounded-full flex items-center justify-center group-hover:scale-110 transition-bounce">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2 group-hover:text-secondary transition-smooth">
                      {achievement.number}
                    </div>
                    <div className="font-semibold text-foreground mb-1">
                      {achievement.label}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {achievement.description}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20 text-center max-w-4xl mx-auto">
          <div className="bg-gradient-hero p-12 rounded-2xl text-white shadow-strong">
            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
            <p className="text-xl leading-relaxed opacity-90">
              "To empower students with knowledge, skills, and confidence needed to excel in their 
              academic journey and achieve their life goals through innovative teaching methods and 
              personalized guidance."
            </p>
            <div className="mt-8">
              <Button variant="accent" size="lg" className="text-lg px-8 py-4 h-auto">
                Join Our Community
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;