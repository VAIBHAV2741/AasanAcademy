import { Button } from "@/components/ui/button";
import { Play, Star, Users, Trophy } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import { useNavigate } from "react-router-dom";
import Video from "./Video";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <>
      <section id="hero" className="min-h-screen flex items-center bg-gradient-to-br from-accent via-background to-muted">
        <div className="container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                  <Star className="w-4 h-4" />
                  <span className="mt-2">India's Top CUET CLAT and Hotel Management Coaching</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  Crack <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">CUET CLAT AND HOTEL MANAGMENT</span> with <br />
                  Confidence
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
                  Join thousands of successful students who've achieved their dream university admissions with our expert guidance and proven teaching methodology.
                </p>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">5000+</p>
                    <p className="text-sm text-muted-foreground">Students Trained</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">95%</p>
                    <p className="text-sm text-muted-foreground">Success Rate</p>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/9572503390"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-lg px-8 py-6 rounded-md bg-primary text-white hover:bg-primary/90 transition-colors font-semibold"
                  style={{ textDecoration: "none" }}
                >
                  Join Now - Start Your Journey
                </a>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6"
                  onClick={() => navigate("/instructor")}
                >
                  <Play className="w-5 h-5 mr-2" />
                  Check Our Instructors
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-4 pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full border-2 border-background flex items-center justify-center text-white text-xs font-semibold"
                    >
                      {i}
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Join 1000+ students this month</p>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-sm text-muted-foreground ml-2">4.9/5 (2,500 reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative animate-slide-up">
              <div className="relative">
                <img
                  src="Aasan.jpg"
                  alt="Students studying for CUET in modern classroom"
                  className="w-full h-auto rounded-2xl shadow-card"
                />
                {/* Floating Cards */}
                <div className="absolute -top-4 -left-4 bg-white rounded-lg p-4 shadow-lg animate-bounce-in">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-semibold text-sm">✓</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Rank 1 Achieved!</p>
                      <p className="text-xs text-gray-500">CUET 2024</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white rounded-lg p-4 shadow-lg animate-bounce-in" style={{ animationDelay: "0.3s" }}>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Trophy className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Top 10 Institute</p>
                      <p className="text-xs text-gray-500">Education Awards 2024</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Embed Video Section Below Hero */}
        
      </section>
      <Video />
    </>
  );
};

export default HeroSection;