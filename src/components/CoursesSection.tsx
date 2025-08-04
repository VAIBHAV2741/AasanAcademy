import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, BookOpen, Video, CheckCircle } from "lucide-react";

const CoursesSection = () => {
  const courses = [
    {
      title: "Physics Complete Course",
      description: "Comprehensive physics preparation covering all CUET syllabus topics with practical applications.",
      duration: "6 Months",
      batchSize: "15 Students",
      mode: "Online + Offline",
      price: "₹15,000",
      features: [
        "100+ Video Lectures",
        "Weekly Mock Tests",
        "Doubt Clearing Sessions",
        "Study Material Included",
        "Previous Year Papers"
      ],
      popular: false,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Mathematics Master Class",
      description: "Advanced mathematics coaching with problem-solving techniques and shortcut methods.",
      duration: "6 Months",
      batchSize: "12 Students",
      mode: "Online + Offline",
      price: "₹16,000",
      features: [
        "120+ Video Lectures",
        "Daily Practice Sets",
        "Personal Mentor",
        "Formula Booklet",
        "Revision Classes"
      ],
      popular: true,
      color: "from-primary to-primary-glow"
    },
    {
      title: "Chemistry Excellence",
      description: "Complete chemistry preparation with focus on organic, inorganic, and physical chemistry.",
      duration: "5 Months",
      batchSize: "15 Students",
      mode: "Online + Offline",
      price: "₹14,000",
      features: [
        "90+ Video Lectures",
        "Lab Demonstrations",
        "Reaction Mechanisms",
        "Memory Techniques",
        "Quick Revision Notes"
      ],
      popular: false,
      color: "from-green-500 to-green-600"
    },
    {
      title: "Complete CUET Package",
      description: "All-in-one package covering Physics, Chemistry, Mathematics with additional benefits.",
      duration: "8 Months",
      batchSize: "10 Students",
      mode: "Online + Offline",
      price: "₹35,000",
      originalPrice: "₹45,000",
      features: [
        "300+ Video Lectures",
        "All Subject Coverage",
        "Personal Counseling",
        "University Guidance",
        "Scholarship Support",
        "24/7 Doubt Support"
      ],
      popular: true,
      color: "from-secondary to-purple-600"
    }
  ];

  return (
    <section id="courses" className="py-20 bg-accent/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <BookOpen className="w-4 h-4" />
            <span>Our Courses</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Choose Your Path to <span className="text-primary">CUET Success</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive courses designed by experts to help you excel in CUET entrance examination
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className={`bg-card rounded-2xl p-6 shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-2 relative overflow-hidden ${
                course.popular ? 'ring-2 ring-primary' : ''
              }`}
            >
              {/* Background Gradient */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${course.color} opacity-10 rounded-full -translate-y-16 translate-x-16`}></div>
              
              {/* Popular Badge */}
              {course.popular && (
                <div className="absolute -top-2 -right-2">
                  <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                </div>
              )}

              <div className="relative z-10 space-y-4">
                {/* Course Header */}
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{course.title}</h3>
                  <p className="text-muted-foreground text-sm">{course.description}</p>
                </div>

                {/* Course Details */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="text-foreground">{course.duration}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm">
                    <Users className="w-4 h-4 text-primary" />
                    <span className="text-foreground">{course.batchSize}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm">
                    <Video className="w-4 h-4 text-primary" />
                    <span className="text-foreground">{course.mode}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  {course.features.slice(0, 3).map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                  {course.features.length > 3 && (
                    <p className="text-sm text-muted-foreground">
                      +{course.features.length - 3} more features
                    </p>
                  )}
                </div>

                {/* Price */}
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-2xl font-bold text-foreground">{course.price}</span>
                    {course.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">{course.originalPrice}</span>
                    )}
                  </div>
                  
                  <Button 
                    variant={course.popular ? "hero" : "outline"} 
                    className="w-full"
                  >
                    Enroll Now
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Need help choosing the right course?</p>
          <Button variant="cta" size="lg">
            Get Free Counseling
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;