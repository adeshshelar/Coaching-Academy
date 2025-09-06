import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Engineering Student",
      content: "The personalized coaching approach helped me improve my grades significantly. The teachers are incredibly supportive and knowledgeable. I couldn't have achieved my goals without their guidance.",
      rating: 5,
      image: "SJ"
    },
    {
      name: "Michael Chen",
      role: "Medical Aspirant", 
      content: "Excellent preparation for competitive exams! The mock tests and strategic guidance were invaluable. I successfully cleared my entrance exam on the first attempt thanks to their comprehensive program.",
      rating: 5,
      image: "MC"
    },
    {
      name: "Emily Rodriguez",
      role: "High School Graduate",
      content: "The flexible scheduling allowed me to balance my studies perfectly. The quality of teaching is outstanding, and the individual attention made all the difference in my academic performance.",
      rating: 5,
      image: "ER"
    },
    {
      name: "David Kumar",
      role: "Business Student",
      content: "Great learning environment with modern teaching methods. The instructors are patient and explain concepts clearly. This coaching center transformed my understanding of complex subjects.",
      rating: 5,
      image: "DK"
    },
    {
      name: "Lisa Thompson",
      role: "Parent",
      content: "My daughter's confidence and grades improved dramatically after joining. The progress tracking system keeps parents informed, and the teachers genuinely care about each student's success.",
      rating: 5,
      image: "LT"
    },
    {
      name: "James Wilson",
      role: "College Student",
      content: "The goal-oriented training approach is fantastic. They helped me identify my strengths and work on my weaknesses systematically. Highly recommend for serious students.",
      rating: 5,
      image: "JW"
    }
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Our <span className="text-primary">Students Say</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Real stories from students and parents who have experienced the transformative 
            power of our coaching programs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group hover:shadow-medium transition-smooth hover:-translate-y-2 border-0 shadow-soft bg-card/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-primary opacity-20" />
                </div>
                
                <p className="text-foreground/80 leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-card/80 backdrop-blur-sm p-6 rounded-full shadow-soft">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-accent text-accent" />
              ))}
            </div>
            <div className="text-lg font-semibold">
              <span className="text-2xl text-primary">4.9/5</span> from 500+ reviews
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;