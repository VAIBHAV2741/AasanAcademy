import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, Trophy, Users } from "lucide-react";
import studentSuccessImage from "@/assets/student-success.jpg";

const SuccessSection = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      rank: "AIR 45",
      university: "Delhi University",
      course: "B.Sc Physics",
      image: studentSuccessImage,
      testimonial: "CUET Academy's comprehensive approach and expert faculty helped me achieve my dream rank. The mock tests and doubt clearing sessions were incredibly helpful.",
      rating: 5,
      batch: "2024"
    },
    {
      name: "Arjun Patel",
      rank: "AIR 112",
      university: "BHU Varanasi",
      course: "B.Tech Computer Science",
      image: studentSuccessImage,
      testimonial: "The structured course material and personalized attention from teachers made all the difference. I'm grateful for their support throughout my preparation.",
      rating: 5,
      batch: "2024"
    },
    {
      name: "Sneha Gupta",
      rank: "AIR 78",
      university: "Jamia Millia Islamia",
      course: "B.A English",
      image: studentSuccessImage,
      testimonial: "Outstanding coaching with excellent study materials. The faculty's dedication and the regular tests helped me stay on track and achieve my goals.",
      rating: 5,
      batch: "2023"
    },
    {
      name: "Rahul Kumar",
      rank: "AIR 203",
      university: "Aligarh Muslim University",
      course: "B.Sc Mathematics",
      image: studentSuccessImage,
      testimonial: "CUET Academy's teaching methodology is exceptional. They focus on conceptual clarity and provide ample practice which helped me crack CUET with confidence.",
      rating: 5,
      batch: "2023"
    }
  ];

  const stats = [
    { number: "500+", label: "Top 100 Rankers", icon: Trophy },
    { number: "2000+", label: "University Selections", icon: Users },
    { number: "95%", label: "Success Rate", icon: Star },
  ];

  return (
    <section id="success" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <Trophy className="w-4 h-4" />
            <span>Success Stories</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Our Students' <span className="text-primary">Achievements</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Celebrating the success of our students who achieved top ranks in CUET and secured admissions in premier universities
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center p-6 bg-card rounded-xl shadow-card">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-glow rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-foreground mb-2">{stat.number}</h3>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Background Quote */}
              <div className="absolute top-4 right-4 opacity-10">
                <Quote className="w-12 h-12 text-primary" />
              </div>

              <div className="relative z-10 space-y-4">
                {/* Student Info */}
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.image}
                    alt={`${testimonial.name} - CUET Topper`}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <Badge variant="secondary" className="text-xs">
                      {testimonial.rank}
                    </Badge>
                  </div>
                </div>

                {/* Achievement Details */}
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{testimonial.university}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">{testimonial.course}</p>
                  <p className="text-xs text-muted-foreground">Batch {testimonial.batch}</p>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial */}
                <blockquote className="text-sm text-muted-foreground italic leading-relaxed">
                  "{testimonial.testimonial}"
                </blockquote>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-secondary p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Write Your Success Story?</h3>
            <p className="text-lg mb-6 opacity-90">
              Join thousands of successful students and achieve your dream university admission
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Start Your Journey
              </button>
              <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                View All Success Stories
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessSection;