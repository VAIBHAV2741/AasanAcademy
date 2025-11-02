import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  ChevronRight 
} from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Courses", href: "#courses" },
    { name: "Success Stories", href: "#success" },
    { name: "Why Choose Us", href: "#why-choose" },
    { name: "Contact", href: "#contact" },
  ];

  const courses = [
    { name: "Hotel Management Complete Course", href: "#courses" },
    { name: "Independence Day Special", href: "#courses" },
    { name: "CLAT Complete Course", href: "#courses" },
    { name: "Complete CUET Package", href: "#courses" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", color: "hover:text-blue-600" },
    { icon: Twitter, href: "#", color: "hover:text-blue-400" },
    { icon: Instagram, href: "https://www.instagram.com/cuet_wizard27?igsh=a3lnZmFtd2UwdTJ3", color: "hover:text-pink-600" },
    { icon: Youtube, href: "#", color: "hover:text-red-600" },
  ];

  return (
    <footer className="bg-foreground text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-primary-glow rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Aasan Academy</h3>
                <p className="text-sm text-gray-300">Excellence in Education</p>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed">
              Empowering students to achieve their academic dreams through expert guidance, 
              innovative teaching methods, and comprehensive CUET, CLAT, and Hotel Management preparation programs.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center transition-colors ${social.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="flex items-center space-x-2 text-gray-300 hover:text-primary transition-colors group"
                  >
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Courses</h4>
            <ul className="space-y-3">
              {courses.map((course, index) => (
                <li key={index}>
                  <a
                    href={course.href}
                    className="flex items-center space-x-2 text-gray-300 hover:text-primary transition-colors group"
                  >
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    <span>{course.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">Uttar Pradesh Kanpur</p>
                  {/* <p className="text-gray-300">Noida, Uttar Pradesh 201301</p> */}
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-gray-300">+91 9572503390</p>
                  <p className="text-gray-300">+91 9205729343</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-gray-300">rakeshismd16@gmail.com</p>
                  {/* <p className="text-gray-300">admissions@cuetacademy.com</p> */}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-sm">
              <p>&copy; 2025 Aasan Academy  All rights reserved.</p>
            </div>
            
            <div className="flex flex-wrap items-center space-x-6 text-sm text-gray-300">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Refund Policy</a>
              <a href="#" className="hover:text-primary transition-colors">FAQ</a>
            </div>
          </div>
        </div>

        {/* SEO Keywords Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="text-center text-xs text-gray-400">
            {/* SEO Keywords Section */}
<div className="border-t border-gray-800 mt-8 pt-8">
  <div className="text-center text-xs text-gray-400">
    <p className="mb-2">
      <strong>Keywords:</strong>{' '}
      CUET Coaching in India | Top CUET Institute | Best CUET Preparation | CUET Physics Coaching | CUET Mathematics Classes | CUET Chemistry Preparation | CUET Mock Tests | University Entrance Coaching | Delhi University Admission | CUET Online Classes | Best CUET Academy | CUET Success Stories | CLAT Coaching in India | Top CLAT Institute | CLAT Preparation Classes | CLAT Online Coaching | CLAT Mock Tests | Best CLAT Academy | CLAT Success Stories | Hotel Management Coaching | NCHMCT JEE Preparation | Best Hotel Management Institute | Hotel Management Entrance Mock Tests | Top Hotel Management Coaching in India
    </p>
    <p>
      Serving areas: Uttar Pradesh, Delhi NCR, and students across India through online programs.
    </p>
  </div>
</div>
            <p className="mb-2">
              <strong>Keywords:</strong> CUET Coaching in India | Top CUET Institute | Best CUET Preparation | CUET Physics Coaching | CUET Mathematics Classes | CUET Chemistry Preparation | CUET Mock Tests | University Entrance Coaching | Delhi University Admission | CUET Online Classes | Best CUET Academy | CUET Success Stories | CLAT Coaching in India | Top CLAT Institute | CLAT Preparation Classes | CLAT Online Coaching | CLAT Mock Tests | Best CLAT Academy | CLAT Success Stories | Hotel Management Coaching | NCHMCT JEE Preparation | Best Hotel Management Institute | Hotel Management Entrance Mock Tests
            </p>
            Serving areas: Uttar Pradesh, Delhi NCR, and students across India through online programs 
              and students across India through online programs
            <p>
              
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;