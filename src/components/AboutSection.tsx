import { Button } from "@/components/ui/button";
import { Award, Clock, Users, Target } from "lucide-react";

const AboutSection = () => {
  const achievements = [
    {
      icon: Award,
      number: "12+",
      label: "Years of Excellence",
      description: "Proven track record in CUET CLAT and Hotel Management coaching"
    },
    {
      icon: Users,
      number: "5000+",
      label: "Students Trained",
      description: "Successfully guided to top universities"
    },
    {
      icon: Target,
      number: "95%",
      label: "Success Rate",
      description: "Students clear CUET CLAT and Hotel Management in first attempt"
    },
    {
      icon: Clock,
      number: "24/7",
      label: "Doubt Support",
      description: "Round-the-clock academic assistance"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <Award className="w-4 h-4" />
                <span>About Aasan Academy</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                Empowering Students to Achieve Their <span className="text-primary">Academic Dreams</span>
              </h2>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Since 2022, Aasan Academy has been at the forefront of entrance exam preparation, 
                helping thousands of students secure admissions in India's top universities. Our 
                comprehensive approach combines expert faculty, innovative teaching methods, and 
                personalized attention to ensure every student reaches their full potential.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-1">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Expert Faculty Team</h3>
                  <p className="text-muted-foreground"> Engineering graduates with 12+ years of teaching experience</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-1">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Proven Methodology</h3>
                  <p className="text-muted-foreground">Structured curriculum aligned with latest CUET, CLAT, and Hotel Management patterns</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-1">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Individual Attention</h3>
                  <p className="text-muted-foreground">Small batch sizes ensuring personalized mentoring</p>
                </div>
              </div>
            </div>

            {/* <Button variant="cta" size="lg" className="w-fit">
              Learn More About Our Story
            </Button> */}
          </div>

          {/* Right Content - Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div
                  key={index}
                  className="bg-card rounded-xl p-6 shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-primary-glow rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{achievement.number}</h3>
                  <p className="font-semibold text-foreground mb-1">{achievement.label}</p>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;