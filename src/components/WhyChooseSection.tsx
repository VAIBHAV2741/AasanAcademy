import { Card } from "@/components/ui/card";
import { 
  Users, 
  GraduationCap, 
  MessageCircle, 
  FileText, 
  Clock, 
  Award,
  BookOpen,
  TrendingUp,
  CheckCircle
} from "lucide-react";
import expertFacultyImage from "@/assets/expert-faculty.jpg";

const WhyChooseSection = () => {
  const features = [
    {
      icon: Users,
      title: "Small Batch Size",
      description: "Maximum 150 students per batch ensuring personalized attention and doubt clearing for every student.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: GraduationCap,
      title: "Expert Faculty",
      description: "Engineering graduates with 5+ years teaching experience and proven track record in CUET, CLAT, Hotel Management coaching.",
      color: "from-primary to-primary-glow"
    },
    {
      icon: MessageCircle,
      title: "24/7 Doubt Clearing",
      description: "Round-the-clock doubt support through WhatsApp, online sessions, and dedicated help desk.",
      color: "from-green-500 to-green-600"
    },
    {
      icon: FileText,
      title: "Regular Mock Tests",
      description: "Weekly full-length mock tests with detailed analysis and performance tracking to monitor progress.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Clock,
      title: "Flexible Timings",
      description: "Morning, evening, and weekend batches available to accommodate school and college schedules.",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "95% success rate with 500+ students securing top ranks in CUET, CLAT, Hotel Management examinations over the years.",
      color: "from-red-500 to-red-600"
    },
    {
      icon: BookOpen,
      title: "Comprehensive Study Material",
      description: "Updated study materials, practice books, and online resources aligned with latest CUET, CLAT, Hotel Management syllabus.",
      color: "from-teal-500 to-teal-600"
    },
    {
      icon: TrendingUp,
      title: "Performance Tracking",
      description: "Detailed progress reports, rank analysis, and personalized improvement strategies for each student.",
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  const methodologySteps = [
    {
      step: "01",
      title: "Foundation Building",
      description: "Strong conceptual clarity with fundamental understanding of each subject"
    },
    {
      step: "02", 
      title: "Practice & Application",
      description: "Extensive problem-solving practice with varied difficulty levels"
    },
    {
      step: "03",
      title: "Mock Tests & Analysis",
      description: "Regular assessments with detailed performance analysis and feedback"
    },
    {
      step: "04",
      title: "Revision & Strategy",
      description: "Systematic revision with exam strategies and time management techniques"
    }
  ];

  return (
    <section id="why-choose" className="py-20 bg-accent/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            <span>Why Choose Us</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            What Makes Us <span className="text-primary">Different</span>
          </h2>
          
          <p className="text-2xl text-muted-foreground max-w-2xl mx-auto">
            Discover the unique advantages that set Aasan Academy apart from other coaching institutes
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center group"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Teaching Methodology */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Methodology */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                Our Proven <span className="text-primary">Teaching Methodology</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Our systematic 4-step approach ensures comprehensive preparation and guaranteed results for CUET, CLAT, and Hotel Management aspirants.
              </p>
            </div>

            <div className="space-y-6">
              {methodologySteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-primary-glow rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">{step.step}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{step.title}</h4>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Faculty Image */}
          <div className="relative">
            <img
              src="Banner2.jpg"
              alt="Expert CUET faculty teaching students"
              className="w-full h-auto rounded-2xl shadow-card"
            />
            
            {/* Overlay Stats */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold">12+</p>
                  <p className="text-sm opacity-90">Years Experience</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">Engineering Faculty at Top Institutions</p>
                  <p className="text-sm opacity-90">Qualified Faculty</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;