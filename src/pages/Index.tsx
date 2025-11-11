import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Countdown from "@/components/Countdown";
import HeroSlider from "@/components/HeroSlider";
import { Trophy, Users, Calendar, Award } from "lucide-react";

const Index = () => {
  const events = [
    { name: "Cricket", icon: "🏏", description: "6-over and T20 formats" },
    { name: "Football", icon: "⚽", description: "5v5 and 11v11 tournaments" },
    { name: "E-Sports", icon: "🎮", description: "Valorant, BGMI, FIFA" },
    { name: "Basketball", icon: "🏀", description: "3v3 and full court" },
    { name: "Volleyball", icon: "🏐", description: "Men's & Women's" },
    { name: "Kabaddi", icon: "🤼", description: "Traditional & Modern" },
  ];

  const highlights = [
    { icon: Trophy, title: "50+ Events", description: "Sports & Cultural Activities" },
    { icon: Users, title: "5000+ Participants", description: "From Colleges Nationwide" },
    { icon: Calendar, title: "3 Days", description: "Non-stop Action" },
    { icon: Award, title: "₹5 Lakhs", description: "Total Prize Money" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Slider */}
      <section className="relative pt-20">
        <HeroSlider />
      </section>

      {/* Countdown Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-xl md:text-2xl font-display text-primary mb-6">Event Begins In</h3>
            <Countdown />
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
              <Link to="/registration">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 hover-glow text-lg px-8 py-6">
                  Register Now
                </Button>
              </Link>
              <Link to="/events">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-6">
                  View Events
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-b from-background to-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display gradient-text mb-4">
              About AAVHAN 2025
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              AAVHAN is more than just an event – it's a celebration of talent, teamwork, and triumph. 
              Experience three days of thrilling sports competitions, cultural performances, and memories 
              that will last a lifetime.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <Card key={index} className="text-center hover:border-primary transition-all hover-glow bg-card">
                <CardHeader>
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <CardTitle className="text-2xl font-display gradient-text">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display gradient-text mb-4">
              Featured Events
            </h2>
            <p className="text-muted-foreground text-lg">
              Experience the thrill of competition across multiple sports
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <Card 
                key={index} 
                className="hover:border-primary transition-all hover-glow cursor-pointer group bg-card"
              >
                <CardHeader>
                  <div className="text-5xl mb-3">{event.icon}</div>
                  <CardTitle className="text-2xl font-display text-primary group-hover:gradient-text transition-all">
                    {event.name}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {event.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to="/events">
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/events">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 hover-glow">
                View All Events
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
