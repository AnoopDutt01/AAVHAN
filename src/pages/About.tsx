import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Heart, Zap } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-display gradient-text mb-6">
              About AAVHAN 2025
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A Legacy of Excellence, Competition, and Celebration
            </p>
          </div>

          <div className="max-w-4xl mx-auto mb-16">
            <Card className="bg-card">
              <CardContent className="pt-6">
                <p className="text-lg text-foreground leading-relaxed mb-4">
                  AAVHAN is the flagship annual sports and cultural festival that brings together the brightest 
                  talents from colleges across the nation. Since its inception, AAVHAN has been a platform where 
                  passion meets glory, where dreams take flight, and where champions are born.
                </p>
                <p className="text-lg text-foreground leading-relaxed mb-4">
                  Over three action-packed days, participants compete in more than 50 events spanning various sports 
                  disciplines and cultural activities. From the adrenaline of cricket and football to the strategic 
                  brilliance of chess and e-sports, AAVHAN offers something for everyone.
                </p>
                <p className="text-lg text-foreground leading-relaxed">
                  With over 5000 participants expected from colleges nationwide, AAVHAN 2025 promises to be the 
                  biggest and most spectacular edition yet. Join us in creating memories that will last a lifetime!
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center hover:border-primary transition-all hover-glow bg-card">
              <CardHeader>
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Target className="text-primary" size={32} />
                </div>
                <CardTitle className="text-2xl font-display text-primary">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To foster excellence in sports and culture while building lasting friendships and 
                  memories through healthy competition and celebration.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:border-primary transition-all hover-glow bg-card">
              <CardHeader>
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="text-primary" size={32} />
                </div>
                <CardTitle className="text-2xl font-display text-primary">Our Values</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Integrity, sportsmanship, inclusivity, and excellence form the cornerstone of 
                  everything we do at AAVHAN.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:border-primary transition-all hover-glow bg-card">
              <CardHeader>
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="text-primary" size={32} />
                </div>
                <CardTitle className="text-2xl font-display text-primary">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To become the premier college sports festival in the nation, setting benchmarks 
                  for organization, participation, and celebration.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-br from-secondary to-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-3xl font-display gradient-text text-center">
                Join the AAVHAN Family
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground text-lg">
                Whether you're a competitor, a spectator, or a volunteer, AAVHAN welcomes you 
                with open arms. Together, let's create magic and make AAVHAN 2025 an unforgettable experience!
              </p>
            </CardContent>
          </Card>

          {/* Sponsors Section */}
          <div className="mt-20">
            <h2 className="text-4xl md:text-5xl font-display gradient-text text-center mb-12">
              Our Sponsors
            </h2>
            
            <div className="space-y-12">
              {/* Title Sponsor */}
              <div className="text-center">
                <h3 className="text-2xl font-display text-primary mb-8">Title Sponsor</h3>
                <div className="flex justify-center">
                  <Card className="w-80 h-40 hover:border-primary transition-all hover-glow bg-card flex items-center justify-center">
                    <CardContent className="p-0">
                      <div className="text-4xl font-display gradient-text">Title Sponsor</div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Gold Sponsors */}
              <div className="text-center">
                <h3 className="text-2xl font-display text-primary mb-8">Gold Sponsors</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="h-32 hover:border-primary transition-all hover-glow bg-card flex items-center justify-center">
                      <CardContent className="p-0">
                        <div className="text-2xl font-display text-primary">Gold Sponsor {i}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Silver Sponsors */}
              <div className="text-center">
                <h3 className="text-2xl font-display text-primary mb-8">Silver Sponsors</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
                  {[1, 2, 3, 4].map((i) => (
                    <Card key={i} className="h-28 hover:border-primary transition-all hover-glow bg-card flex items-center justify-center">
                      <CardContent className="p-0">
                        <div className="text-lg font-display text-muted-foreground">Silver {i}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Associate Sponsors */}
              <div className="text-center pb-8">
                <h3 className="text-2xl font-display text-primary mb-8">Associate Partners</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-6xl mx-auto">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Card key={i} className="h-24 hover:border-primary transition-all hover-glow bg-card flex items-center justify-center">
                      <CardContent className="p-0">
                        <div className="text-sm font-display text-muted-foreground">Partner {i}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
