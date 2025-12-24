// Mock data for the volunteer management system
export const mockStats = {
  totalVolunteers: 120,
  upcomingEvents: 15,
  hoursThisMonth: 450
};

export const mockEvents = [
  {
    id: 1,
    title: "Weekend Shelter Cleaning",
    date: "2024-01-15",
    time: "09:00 AM",
    location: "Downtown Animal Shelter",
    slotsTotal: 10,
    slotsFilledCount: 6,
    description: "Help clean and organize the animal shelter facilities"
  },
  {
    id: 2,
    title: "Community Food Drive",
    date: "2024-01-18",
    time: "02:00 PM",
    location: "Community Center",
    slotsTotal: 15,
    slotsFilledCount: 8,
    description: "Sort and distribute food donations to families in need"
  },
  {
    id: 3,
    title: "Senior Tech Support Workshop",
    date: "2024-01-20",
    time: "10:00 AM",
    location: "Senior Center",
    slotsTotal: 8,
    slotsFilledCount: 3,
    description: "Teach seniors how to use smartphones and tablets"
  },
  {
    id: 4,
    title: "Park Cleanup",
    date: "2024-01-22",
    time: "08:00 AM",
    location: "Riverside Park",
    slotsTotal: 20,
    slotsFilledCount: 12,
    description: "Clean up litter and maintain park facilities"
  }
];

export const mockVolunteers = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "(555) 123-4567",
    status: "Active",
    totalHours: 45,
    skills: ["Event Planning", "Communication"]
  },
  {
    id: 2,
    name: "Mike Chen",
    email: "mike.chen@email.com",
    phone: "(555) 234-5678",
    status: "Active",
    totalHours: 32,
    skills: ["Tech Support", "Teaching"]
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.r@email.com",
    phone: "(555) 345-6789",
    status: "Pending",
    totalHours: 0,
    skills: ["Animal Care", "Cleaning"]
  },
  {
    id: 4,
    name: "David Wilson",
    email: "david.w@email.com",
    phone: "(555) 456-7890",
    status: "Active",
    totalHours: 67,
    skills: ["Food Service", "Organization"]
  }
];

export const mockChartData = [
  { month: 'Jul', volunteers: 85 },
  { month: 'Aug', volunteers: 92 },
  { month: 'Sep', volunteers: 78 },
  { month: 'Oct', volunteers: 105 },
  { month: 'Nov', volunteers: 118 },
  { month: 'Dec', volunteers: 120 }
];