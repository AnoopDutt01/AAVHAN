import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { sportsEvents, esportsEvents } from "@/data/events";

const Events = () => {

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-display gradient-text mb-6">
              Events
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose Your Battleground - Over 50 Events Awaiting Champions
            </p>
          </div>

          {/* Sports Events */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-8">
              Sports Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sportsEvents.map((event, index) => (
                <Card key={index} className="hover:border-primary transition-all hover-glow bg-card group">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="text-5xl">{event.icon}</div>
                      <Badge className="bg-primary/20 text-primary border-primary">
                        {event.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl font-display text-primary group-hover:gradient-text transition-all">
                      {event.name}
                    </CardTitle>
                    <CardDescription className="text-foreground">
                      {event.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Rules & Format:</p>
                      <p className="text-sm text-foreground">{event.rules}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Prize Pool:</p>
                      <p className="text-lg font-display text-primary">{event.prize}</p>
                    </div>
                    <Link to={`/event/${event.id}`}>
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        View Details
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* E-Sports Events */}
          <section>
            <h2 className="text-3xl md:text-4xl font-display text-primary mb-8">
              E-Sports Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {esportsEvents.map((event, index) => (
                <Card key={index} className="hover:border-primary transition-all hover-glow bg-card group">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="text-5xl">{event.icon}</div>
                      <Badge className="bg-accent/20 text-accent border-accent">
                        {event.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl font-display text-primary group-hover:gradient-text transition-all">
                      {event.name}
                    </CardTitle>
                    <CardDescription className="text-foreground">
                      {event.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Rules & Format:</p>
                      <p className="text-sm text-foreground">{event.rules}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Prize Pool:</p>
                      <p className="text-lg font-display text-primary">{event.prize}</p>
                    </div>
                    <Link to={`/event/${event.id}`}>
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        View Details
                      </Button>
                    </Link>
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

export default Events;
