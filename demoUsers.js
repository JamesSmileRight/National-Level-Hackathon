export const demoUsers = [
  {
    id: "u1",
    email: "itclient@jjenergy.com",
    password: "office123",
    type: "it_office",
    name: "Alex Carter",
    company: "NexaTech Ltd",
    location: "London, UK",
    avatar: "AC",
    plan: "Growth",
    joinedDate: "March 2025",
  },
  {
    id: "u2",
    email: "factory@jjenergy.com",
    password: "factory123",
    type: "manufacturing",
    name: "Priya Nair",
    company: "Apex Manufacturing Co.",
    location: "Birmingham, UK",
    avatar: "PN",
    plan: "Growth",
    joinedDate: "January 2025",
  },
  {
    id: "u3",
    email: "home@jjenergy.com",
    password: "home123",
    type: "home",
    name: "James Osei",
    company: "Residential — Smart Home",
    location: "Manchester, UK",
    avatar: "JO",
    plan: "Starter",
    joinedDate: "June 2025",
  },
  {
    id: "u4",
    email: "admin@jjenergy.com",
    password: "admin123",
    type: "admin",
    name: "Sarah Mitchell",
    company: "WattWise",
    location: "London, UK",
    avatar: "SM",
    plan: "Internal",
    joinedDate: "Jan 2024",
  },
];

export function authenticateUser(email, password) {
  return demoUsers.find(
    (u) => u.email === email.trim().toLowerCase() && u.password === password
  ) || null;
}
