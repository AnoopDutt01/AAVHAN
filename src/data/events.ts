export interface Event {
  id: string;
  name: string;
  icon: string;
  description: string;
  rules: string;
  prize: string;
  category: string;
  detailedRules: string[];
  schedule: string;
  teamSize?: string;
  contactPerson?: string;
}

export const sportsEvents: Event[] = [
  {
    id: "cricket",
    name: "Cricket",
    icon: "🏏",
    description: "Experience the thrill of cricket with T20 and 6-over formats",
    rules: "11 players per team, ICC rules apply",
    prize: "₹50,000",
    category: "Team Sport",
    teamSize: "11 players per team",
    schedule: "Day 1 & 2 - 9:00 AM to 6:00 PM",
    detailedRules: [
      "Teams must consist of 11 players with 3 substitutes allowed",
      "Two formats available: T20 (20 overs) and 6-over format",
      "ICC standard rules and regulations apply",
      "Matches will be played with tennis ball in taped ball format",
      "Umpire's decision will be final",
      "Each team must have proper sports attire"
    ]
  },
  {
    id: "football",
    name: "Football",
    icon: "⚽",
    description: "Show your football prowess in 5v5 and 11v11 tournaments",
    rules: "FIFA standard rules, qualified referees",
    prize: "₹40,000",
    category: "Team Sport",
    teamSize: "5v5 or 11v11",
    schedule: "Day 1 & 2 - 8:00 AM to 5:00 PM",
    detailedRules: [
      "Two categories: 5v5 and 11v11 format",
      "FIFA standard rules apply",
      "Match duration: 5v5 (20 mins), 11v11 (45 mins per half)",
      "Qualified referees will officiate all matches",
      "Proper football boots and shin guards mandatory",
      "Yellow and red card system will be strictly followed"
    ]
  },
  {
    id: "basketball",
    name: "Basketball",
    icon: "🏀",
    description: "Dunk your way to victory in 3v3 and full court competitions",
    rules: "FIBA rules, 4 quarters of 10 minutes each",
    prize: "₹35,000",
    category: "Team Sport",
    teamSize: "3v3 or 5v5",
    schedule: "Day 2 - 10:00 AM to 6:00 PM",
    detailedRules: [
      "Two formats: 3v3 streetball and 5v5 full court",
      "FIBA rules apply for full court matches",
      "3v3 format: 10 minutes or first to 21 points",
      "5v5 format: 4 quarters of 10 minutes each",
      "Proper basketball shoes required",
      "Timeout rules as per FIBA standards"
    ]
  },
  {
    id: "volleyball",
    name: "Volleyball",
    icon: "🏐",
    description: "Spike, serve, and block your way to the championship",
    rules: "6 players per team, best of 5 sets",
    prize: "₹30,000",
    category: "Team Sport",
    teamSize: "6 players per team",
    schedule: "Day 1 - 9:00 AM to 5:00 PM",
    detailedRules: [
      "Each team consists of 6 players on court",
      "Best of 5 sets format (first to 3 sets wins)",
      "Each set played to 25 points (must win by 2)",
      "Fifth set (if needed) played to 15 points",
      "Standard volleyball court dimensions",
      "Rotation and substitution rules as per international standards"
    ]
  },
  {
    id: "kabaddi",
    name: "Kabaddi",
    icon: "🤼",
    description: "Traditional Indian sport combining strength and strategy",
    rules: "7 players per team, 20-minute halves",
    prize: "₹25,000",
    category: "Team Sport",
    teamSize: "7 players per team",
    schedule: "Day 3 - 10:00 AM to 4:00 PM",
    detailedRules: [
      "7 players per team on the mat",
      "Two halves of 20 minutes each",
      "Standard Pro Kabaddi League format",
      "Super Raid and Super Tackle bonus points apply",
      "5-minute break between halves",
      "Traditional 'Kabaddi' chant must be continuous"
    ]
  },
  {
    id: "badminton",
    name: "Badminton",
    icon: "🏸",
    description: "Singles and doubles competitions for shuttlers",
    rules: "BWF rules, best of 3 games to 21 points",
    prize: "₹15,000",
    category: "Individual Sport",
    teamSize: "Singles or Doubles",
    schedule: "All 3 Days - 8:00 AM to 7:00 PM",
    detailedRules: [
      "Singles and doubles categories available",
      "Best of 3 games format",
      "Each game played to 21 points",
      "Must win by 2 points (max 30 points)",
      "BWF rules and regulations apply",
      "Players must bring their own rackets"
    ]
  },
  {
    id: "chess",
    name: "Chess",
    icon: "♟️",
    description: "Battle of minds on the 64 squares",
    rules: "FIDE rules, time control: 15+10",
    prize: "₹10,000",
    category: "Individual Sport",
    schedule: "Day 2 & 3 - Throughout the day",
    detailedRules: [
      "FIDE standard rules apply",
      "Time control: 15 minutes + 10 seconds increment",
      "Swiss system tournament format",
      "Multiple rounds throughout the event",
      "Chess boards and clocks provided",
      "No electronic devices allowed during matches"
    ]
  },
  {
    id: "carrom",
    name: "Carrom",
    icon: "🎯",
    description: "Precision and strategy in classic board game",
    rules: "ICF rules, best of 3 boards",
    prize: "₹8,000",
    category: "Individual Sport",
    schedule: "Day 3 - 11:00 AM to 5:00 PM",
    detailedRules: [
      "International Carrom Federation (ICF) rules",
      "Best of 3 boards format",
      "Singles and doubles categories",
      "Each board played to 25 points or 8 covers",
      "Standard carrom boards provided",
      "Proper striking technique must be followed"
    ]
  },
  {
    id: "table-tennis",
    name: "Table Tennis",
    icon: "🏓",
    description: "Fast-paced paddle sport with precision and reflexes",
    rules: "ITTF rules, best of 5 games to 11 points",
    prize: "₹12,000",
    category: "Individual Sport",
    teamSize: "Singles or Doubles",
    schedule: "All 3 Days - 9:00 AM to 6:00 PM",
    detailedRules: [
      "Singles and doubles categories available",
      "Best of 5 games format",
      "Each game played to 11 points",
      "Must win by 2 points",
      "ITTF rules and regulations apply",
      "Players must bring their own paddles"
    ]
  },
  {
    id: "athletics",
    name: "Athletics",
    icon: "🏃",
    description: "Track and field events showcasing speed, strength, and endurance",
    rules: "Multiple events including 100m, 200m, 400m, relay, long jump, shot put",
    prize: "₹30,000",
    category: "Individual Sport",
    schedule: "Day 1 & 2 - 7:00 AM to 12:00 PM",
    detailedRules: [
      "Individual events: 100m, 200m, 400m, 800m",
      "Field events: Long jump, high jump, shot put, javelin",
      "Relay race: 4x100m",
      "International athletics rules apply",
      "Proper sports attire and spikes required",
      "Timing and measurement by electronic equipment"
    ]
  },
  {
    id: "tug-of-war",
    name: "Tug of War",
    icon: "💪",
    description: "Ultimate test of team strength and coordination",
    rules: "8 players per team, best of 3 pulls",
    prize: "₹15,000",
    category: "Team Sport",
    teamSize: "8 players per team",
    schedule: "Day 3 - 2:00 PM to 5:00 PM",
    detailedRules: [
      "8 players per team on the rope",
      "Best of 3 pulls format",
      "4 meters pull required to win",
      "International Tug of War Federation rules",
      "No gloves or special equipment allowed",
      "Team weight categories will be enforced"
    ]
  },
  {
    id: "kho-kho",
    name: "Kho Kho",
    icon: "🏃‍♂️",
    description: "Traditional Indian tag sport requiring speed and strategy",
    rules: "9 players per team, two innings of 9 minutes each",
    prize: "₹20,000",
    category: "Team Sport",
    teamSize: "9 players per team",
    schedule: "Day 2 & 3 - 9:00 AM to 4:00 PM",
    detailedRules: [
      "9 players per team (including 3 substitutes)",
      "Two innings of 9 minutes each",
      "Standard Kho Kho Federation rules",
      "Turn by turn chasing format",
      "Points awarded for successful tags",
      "Proper sports attire required"
    ]
  },
];

export const esportsEvents: Event[] = [
  {
    id: "valorant",
    name: "Valorant",
    icon: "🎮",
    description: "5v5 tactical FPS showdown",
    rules: "Best of 3 format, official tournament settings",
    prize: "₹40,000",
    category: "E-Sports",
    teamSize: "5 players per team",
    schedule: "Day 1 & 2 - Online Qualifiers, Day 3 - Finals",
    detailedRules: [
      "5v5 competitive format",
      "Best of 3 matches (BO3) for eliminations",
      "Best of 5 (BO5) for finals",
      "Official Valorant tournament settings",
      "All agents allowed (no restrictions)",
      "Teams must bring their own peripherals",
      "Gaming PCs and monitors provided"
    ]
  },
  {
    id: "bgmi",
    name: "BGMI",
    icon: "📱",
    description: "Battle Royale championship",
    rules: "Squad matches, multiple rounds",
    prize: "₹35,000",
    category: "E-Sports",
    teamSize: "4 players per squad",
    schedule: "Day 2 & 3 - Multiple rounds",
    detailedRules: [
      "Squad format (4 players per team)",
      "Multiple rounds over 2 days",
      "Classic Erangel and Miramar maps",
      "Points system: Kills + Placement",
      "Top 16 teams qualify for finals",
      "Players must use their own devices",
      "Emulators strictly not allowed"
    ]
  },
  {
    id: "fifa",
    name: "FIFA",
    icon: "🎮",
    description: "Virtual football glory",
    rules: "1v1, latest FIFA version, 6-minute halves",
    prize: "₹20,000",
    category: "E-Sports",
    schedule: "Day 2 - 12:00 PM to 8:00 PM",
    detailedRules: [
      "1v1 format using latest FIFA version",
      "6-minute halves",
      "Ultimate Team mode disabled (use regular teams)",
      "Single elimination knockout format",
      "FIFA e-sports rules apply",
      "Controllers provided (can bring own)",
      "Best of 1 until semifinals (Best of 3 for finals)"
    ]
  },
];

export const allEvents = [...sportsEvents, ...esportsEvents];

export const getEventById = (id: string): Event | undefined => {
  return allEvents.find(event => event.id === id);
};
