import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Instagram, Linkedin, Twitter } from "lucide-react";

const teacherCoordinators = [
  {
    name: "Dr. Rajesh Kumar",
    role: "Faculty Advisor",
    phone: "+91 98765 43210",
    email: "rajesh@aavhan2025.com",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    socials: {
      instagram: "https://instagram.com/rajesh",
      linkedin: "https://linkedin.com/in/rajesh",
      twitter: "https://twitter.com/rajesh"
    }
  },
  {
    name: "Prof. Anjali Mehta",
    role: "Sports Faculty Head",
    phone: "+91 98765 43211",
    email: "anjali@aavhan2025.com",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    socials: {
      instagram: "https://instagram.com/anjali",
      linkedin: "https://linkedin.com/in/anjali"
    }
  },
  {
    name: "Dr. Suresh Patel",
    role: "Event Supervisor",
    phone: "+91 98765 43212",
    email: "suresh@aavhan2025.com",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    socials: {
      instagram: "https://instagram.com/suresh",
      linkedin: "https://linkedin.com/in/suresh"
    }
  }
];

const studentCoordinators = [
  {
    name: "Priya Sharma",
    role: "Overall Coordinator",
    phone: "+91 98765 43220",
    email: "priya@aavhan2025.com",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    socials: {
      instagram: "https://instagram.com/priya",
      linkedin: "https://linkedin.com/in/priya"
    }
  },
  {
    name: "Amit Verma",
    role: "Sports Coordinator",
    phone: "+91 98765 43221",
    email: "amit@aavhan2025.com",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    socials: {
      instagram: "https://instagram.com/amit",
      linkedin: "https://linkedin.com/in/amit",
      twitter: "https://twitter.com/amit"
    }
  },
  {
    name: "Neha Singh",
    role: "E-Sports Coordinator",
    phone: "+91 98765 43222",
    email: "neha@aavhan2025.com",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    socials: {
      instagram: "https://instagram.com/neha",
      linkedin: "https://linkedin.com/in/neha"
    }
  },
  {
    name: "Vikram Reddy",
    role: "Logistics Head",
    phone: "+91 98765 43223",
    email: "vikram@aavhan2025.com",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    socials: {
      instagram: "https://instagram.com/vikram",
      linkedin: "https://linkedin.com/in/vikram",
      twitter: "https://twitter.com/vikram"
    }
  },
  {
    name: "Sneha Desai",
    role: "Registration Head",
    phone: "+91 98765 43224",
    email: "sneha@aavhan2025.com",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
    socials: {
      instagram: "https://instagram.com/sneha",
      linkedin: "https://linkedin.com/in/sneha"
    }
  },
  {
    name: "Arjun Khanna",
    role: "Sponsorship Head",
    phone: "+91 98765 43225",
    email: "arjun@aavhan2025.com",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    socials: {
      instagram: "https://instagram.com/arjun",
      linkedin: "https://linkedin.com/in/arjun",
      twitter: "https://twitter.com/arjun"
    }
  },
  {
    name: "Kavya Iyer",
    role: "Marketing Head",
    phone: "+91 98765 43226",
    email: "kavya@aavhan2025.com",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
    socials: {
      instagram: "https://instagram.com/kavya",
      linkedin: "https://linkedin.com/in/kavya"
    }
  },
  {
    name: "Rohan Malhotra",
    role: "Technical Head",
    phone: "+91 98765 43227",
    email: "rohan@aavhan2025.com",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop",
    socials: {
      instagram: "https://instagram.com/rohan",
      linkedin: "https://linkedin.com/in/rohan",
      twitter: "https://twitter.com/rohan"
    }
  }
];

const Coordinators = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-display gradient-text mb-6">
              Our Team
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Meet the dedicated coordinators making AAVHAN 2025 possible
            </p>
          </div>

          {/* Teachers Coordinators Section */}
          <section className="mb-20">
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-10 text-center">
              Faculty Coordinators
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teacherCoordinators.map((coordinator, index) => (
                <Card key={index} className="overflow-hidden hover:border-primary transition-all hover-glow bg-card group">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={coordinator.image} 
                      alt={coordinator.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  </div>
                  <CardContent className="pt-6 space-y-4">
                    <div className="text-center">
                      <h3 className="text-2xl font-display gradient-text mb-1">
                        {coordinator.name}
                      </h3>
                      <p className="text-primary font-medium">{coordinator.role}</p>
                    </div>

                    <div className="space-y-2">
                      <a 
                        href={`tel:${coordinator.phone}`}
                        className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group/item"
                      >
                        <Phone size={18} className="text-primary" />
                        <span className="text-sm">{coordinator.phone}</span>
                      </a>
                      <a 
                        href={`mailto:${coordinator.email}`}
                        className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group/item"
                      >
                        <Mail size={18} className="text-primary" />
                        <span className="text-sm">{coordinator.email}</span>
                      </a>
                    </div>

                    <div className="flex items-center justify-center gap-4 pt-4 border-t border-border">
                      {coordinator.socials.instagram && (
                        <a 
                          href={coordinator.socials.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Instagram size={20} />
                        </a>
                      )}
                      {coordinator.socials.linkedin && (
                        <a 
                          href={coordinator.socials.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Linkedin size={20} />
                        </a>
                      )}
                      {coordinator.socials.twitter && (
                        <a 
                          href={coordinator.socials.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Twitter size={20} />
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Students Coordinators Section */}
          <section>
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-10 text-center">
              Student Coordinators
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {studentCoordinators.map((coordinator, index) => (
                <Card key={index} className="overflow-hidden hover:border-primary transition-all hover-glow bg-card group">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={coordinator.image} 
                      alt={coordinator.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  </div>
                  <CardContent className="pt-6 space-y-4">
                    <div className="text-center">
                      <h3 className="text-2xl font-display gradient-text mb-1">
                        {coordinator.name}
                      </h3>
                      <p className="text-primary font-medium">{coordinator.role}</p>
                    </div>

                    <div className="space-y-2">
                      <a 
                        href={`tel:${coordinator.phone}`}
                        className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group/item"
                      >
                        <Phone size={18} className="text-primary" />
                        <span className="text-sm">{coordinator.phone}</span>
                      </a>
                      <a 
                        href={`mailto:${coordinator.email}`}
                        className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group/item"
                      >
                        <Mail size={18} className="text-primary" />
                        <span className="text-sm">{coordinator.email}</span>
                      </a>
                    </div>

                    <div className="flex items-center justify-center gap-4 pt-4 border-t border-border">
                      {coordinator.socials.instagram && (
                        <a 
                          href={coordinator.socials.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Instagram size={20} />
                        </a>
                      )}
                      {coordinator.socials.linkedin && (
                        <a 
                          href={coordinator.socials.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Linkedin size={20} />
                        </a>
                      )}
                      {coordinator.socials.twitter && (
                        <a 
                          href={coordinator.socials.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Twitter size={20} />
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Coordinators;
