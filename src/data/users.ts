import { User } from "@/types";

export const avatar = (n: number) => `/avatar.jpg`;

export const currentUser: User = {
  id: "u1",
  name: "Felecia Brown",
  role: "Project Manager",
  email: "example@mail.com",
  phone: "+123-4567-8800",
  birthday: "17 March, 1995",
  location: "New York, NY",
  avatar: "/mylogo.jpg",
  cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80",
};

export const users: User[] = [
  { id: "u2", name: "Ronald Robertson", role: "Product Designer", email: "robe@example.com", phone: "+1 (070) 123-8459", birthday: "17 March, 1995", location: "New York, NY", avatar: avatar(13) },
  { id: "u3", name: "Regina Cooper", role: "Project Manager", email: "regina_cooper@mail.com", phone: "+1 (070) 4567-8800", birthday: "12 May, 1993", location: "Boston, MA", avatar: avatar(14) },
  { id: "u4", name: "Judith Black", role: "Business Analyst", email: "judith@example.com", phone: "+1 (070) 111-2233", birthday: "2 Feb, 1990", location: "Chicago, IL", avatar: avatar(15) },
  { id: "u5", name: "Dustin Williamson", role: "Web Developer", email: "dustin@example.com", phone: "+1 (070) 555-1212", birthday: "9 Sep, 1994", location: "Austin, TX", avatar: avatar(16) },
  { id: "u6", name: "Calvin Flores", role: "Senior Vice President", email: "calvin@example.com", phone: "+1 (070) 777-8899", birthday: "21 Nov, 1988", location: "Miami, FL", avatar: avatar(17) },
  { id: "u7", name: "Nathan Fox", role: "Business Analyst", email: "nathan@example.com", phone: "+1 (070) 222-4433", birthday: "3 Jul, 1992", location: "Seattle, WA", avatar: avatar(18) },
  { id: "u8", name: "Devon Williamson", role: "Product Designer, Apple Inc", email: "devon@example.com", phone: "+1 (070) 888-1122", birthday: "14 Apr, 1991", location: "San Jose, CA", avatar: avatar(19) },
  { id: "u9", name: "Debra Wilson", role: "Project Manager, Facebook Inc", email: "debra@example.com", phone: "+1 (070) 999-2233", birthday: "27 Jun, 1989", location: "Menlo Park, CA", avatar: avatar(20) },
  { id: "u10", name: "Philip Henry", role: "Web Developer, Google Inc", email: "philip@example.com", phone: "+1 (070) 333-4455", birthday: "5 Jan, 1996", location: "Mountain View, CA", avatar: avatar(21) },
  { id: "u11", name: "Mitchell Cooper", role: "Senior Vice President, Amazon Inc", email: "mitchell@example.com", phone: "+1 (070) 444-5566", birthday: "19 Aug, 1987", location: "Seattle, WA", avatar: avatar(22) },
  { id: "u12", name: "Robert Edwards", role: "Business Analyst", email: "robert@example.com", phone: "+1 (070) 121-3344", birthday: "8 Oct, 1993", location: "Denver, CO", avatar: avatar(23) },
  { id: "u13", name: "Kristin Edwards", role: "Designer", email: "kristin@example.com", phone: "+1 (070) 121-9988", birthday: "11 Mar, 1994", location: "Portland, OR", avatar: avatar(24) },
];

export const findUser = (id: string) => [currentUser, ...users].find((u) => u.id === id) ?? users[0];
