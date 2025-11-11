import { useParams, Link, Navigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getEventById } from "@/data/events";
import { Trophy, Users, Calendar, CheckCircle2, ArrowLeft } from "lucide-react";

const EventDetail = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const event = eventId ? getEventById(eventId) : undefined;

  if (!event) {
    return <Navigate to="/events" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <Link to="/events" className="inline-flex items-center text-primary hover:text-primary/80 mb-8 transition-colors">
            <ArrowLeft className="mr-2" size={20} />
            Back to All Events
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Event Header */}
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                  <span className="text-7xl">{event.icon}</span>
                  <div>
                    <h1 className="text-5xl md:text-6xl font-display gradient-text mb-2">
                      {event.name}
                    </h1>
                    <Badge className="bg-primary/20 text-primary border-primary text-lg px-4 py-1">
                      {event.category}
                    </Badge>
                  </div>
                </div>
                <p className="text-xl text-muted-foreground mt-4">
                  {event.description}
                </p>
              </div>

              {/* Detailed Rules */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-2xl font-display text-primary flex items-center gap-2">
                    <CheckCircle2 className="text-primary" />
                    Rules & Regulations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {event.detailedRules.map((rule, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-primary mt-1">•</span>
                        <span className="text-foreground">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Quick Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-lg font-display text-primary flex items-center gap-2">
                      <Calendar className="text-primary" size={20} />
                      Schedule
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground">{event.schedule}</p>
                  </CardContent>
                </Card>

                {event.teamSize && (
                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle className="text-lg font-display text-primary flex items-center gap-2">
                        <Users className="text-primary" size={20} />
                        Team Size
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-foreground">{event.teamSize}</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Prize Pool Card */}
              <Card className="bg-gradient-to-br from-primary/10 via-card to-card border-primary hover-glow">
                <CardHeader>
                  <CardTitle className="text-2xl font-display text-primary flex items-center gap-2">
                    <Trophy className="text-primary" />
                    Prize Pool
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-display gradient-text mb-4">{event.prize}</p>
                  <p className="text-sm text-muted-foreground">
                    Winner takes all! Additional prizes for runners-up.
                  </p>
                </CardContent>
              </Card>

              {/* Registration Card */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-xl font-display text-primary">
                    Ready to Compete?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Register now and secure your spot in {event.name}. Limited slots available!
                  </p>
                  <Link to="/registration">
                    <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 hover-glow">
                      Register Now
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button size="lg" variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                      Contact Us
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Quick Facts */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg font-display text-primary">
                    Quick Facts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category:</span>
                    <span className="text-foreground font-medium">{event.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Format:</span>
                    <span className="text-foreground font-medium">{event.rules}</span>
                  </div>
                  {event.teamSize && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Participants:</span>
                      <span className="text-foreground font-medium">{event.teamSize}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default EventDetail;
