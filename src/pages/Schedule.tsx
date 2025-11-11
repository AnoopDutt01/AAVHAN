import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Schedule = () => {
  const schedule = [
    {
      day: "Day 1",
      date: "March 15, 2025",
      events: [
        { time: "09:00 AM", event: "Opening Ceremony", venue: "Main Auditorium" },
        { time: "10:30 AM", event: "Cricket - Group Stage Begins", venue: "Cricket Ground" },
        { time: "11:00 AM", event: "Football - Preliminary Rounds", venue: "Football Field" },
        { time: "02:00 PM", event: "Chess Tournament - Round 1", venue: "Indoor Stadium" },
        { time: "03:00 PM", event: "E-Sports - Valorant Qualifiers", venue: "Gaming Arena" },
        { time: "05:00 PM", event: "Basketball - Opening Matches", venue: "Basketball Court" },
      ]
    },
    {
      day: "Day 2",
      date: "March 16, 2025",
      events: [
        { time: "09:00 AM", event: "Volleyball - Group Matches", venue: "Volleyball Court" },
        { time: "10:00 AM", event: "Cricket - Quarter Finals", venue: "Cricket Ground" },
        { time: "11:00 AM", event: "Kabaddi - League Matches", venue: "Kabaddi Court" },
        { time: "02:00 PM", event: "Badminton - Singles & Doubles", venue: "Indoor Stadium" },
        { time: "03:00 PM", event: "E-Sports - BGMI Semi-Finals", venue: "Gaming Arena" },
        { time: "04:00 PM", event: "Football - Quarter Finals", venue: "Football Field" },
        { time: "06:00 PM", event: "Cultural Night", venue: "Main Auditorium" },
      ]
    },
    {
      day: "Day 3",
      date: "March 17, 2025",
      events: [
        { time: "09:00 AM", event: "Cricket - Semi Finals", venue: "Cricket Ground" },
        { time: "10:00 AM", event: "Basketball - Semi Finals", venue: "Basketball Court" },
        { time: "11:00 AM", event: "Chess - Finals", venue: "Indoor Stadium" },
        { time: "02:00 PM", event: "Football - Finals", venue: "Football Field" },
        { time: "04:00 PM", event: "Cricket - Finals", venue: "Cricket Ground" },
        { time: "05:00 PM", event: "E-Sports - All Finals", venue: "Gaming Arena" },
        { time: "07:00 PM", event: "Closing Ceremony & Prize Distribution", venue: "Main Auditorium" },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-display gradient-text mb-6">
              Schedule
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Three Days of Non-Stop Action - Plan Your AAVHAN Experience
            </p>
          </div>

          <div className="space-y-12">
            {schedule.map((day, dayIndex) => (
              <div key={dayIndex}>
                <div className="mb-6">
                  <h2 className="text-3xl font-display text-primary mb-2">{day.day}</h2>
                  <p className="text-lg text-muted-foreground">{day.date}</p>
                </div>

                <div className="space-y-4">
                  {day.events.map((item, itemIndex) => (
                    <Card 
                      key={itemIndex}
                      className="hover:border-primary transition-all hover-glow bg-card"
                    >
                      <CardContent className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                          <div className="md:col-span-2">
                            <div className="inline-flex px-4 py-2 bg-primary/10 text-primary rounded-lg font-display text-lg">
                              {item.time}
                            </div>
                          </div>
                          <div className="md:col-span-7">
                            <h3 className="text-xl font-semibold text-foreground mb-1">
                              {item.event}
                            </h3>
                          </div>
                          <div className="md:col-span-3 text-right">
                            <span className="inline-flex items-center gap-2 text-muted-foreground">
                              <span>📍</span>
                              <span>{item.venue}</span>
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Card className="mt-12 bg-gradient-to-br from-secondary to-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-display gradient-text text-center">
                Important Note
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground">
                Schedule is subject to change. Please check the official AAVHAN app or website for real-time updates.
                Participants are advised to report at least 30 minutes before their scheduled event time.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Schedule;
