"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Clock, MapPin, Search, Star, Users } from "lucide-react";
import PublicNavBar from "@/components/PublicNavBar";
import TopNavBar from "@/components/dashboard/TopNavBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/context/auth-context";

const SAMPLE_USERS = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 4.9,
    skills: ["Machine Learning", "Python", "Data Science"],
    location: "Bangalore, India",
    availability: "Weekday evenings",
    image: "/experts/priya.jpg",
    level: "Expert",
    students: 1580,
    languages: ["English", "Hindi", "Kannada"],
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    rating: 4.8,
    skills: ["Photography", "Video Editing", "Adobe Suite"],
    location: "New York, USA",
    availability: "Flexible hours",
    image: "/experts/marcus.jpg",
    level: "Professional",
    students: 856,
    languages: ["English", "Spanish"],
  },
  {
    id: 3,
    name: "Rajesh Kumar",
    rating: 4.7,
    skills: ["Web Development", "React", "Node.js"],
    location: "Mumbai, India",
    availability: "Weekends",
    image: "/experts/rajesh.jpg",
    level: "Advanced",
    students: 932,
    languages: ["English", "Hindi", "Marathi"],
  },
  {
    id: 4,
    name: "Ananya Patel",
    rating: 4.8,
    skills: ["UI/UX Design", "Figma", "Product Design"],
    location: "Delhi, India",
    availability: "Weekdays",
    image: "/experts/ananya.jpg",
    level: "Professional",
    students: 745,
    languages: ["English", "Hindi"],
  },
];

export default function SearchPage() {
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [skillLevel, setSkillLevel] = useState("all");
  const [location, setLocation] = useState("all");

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return SAMPLE_USERS.filter((user) => {
      const matchesSearch =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.skills.some((skill) => skill.toLowerCase().includes(query)) ||
        user.location.toLowerCase().includes(query) ||
        user.languages.some((language) =>
          language.toLowerCase().includes(query),
        );

      const matchesLevel =
        skillLevel === "all" || user.level.toLowerCase() === skillLevel;
      const matchesLocation =
        location === "all" ||
        (location === "india" && user.location.includes("India")) ||
        (location === "global" && !user.location.includes("India"));

      return matchesSearch && matchesLevel && matchesLocation;
    });
  }, [location, searchQuery, skillLevel]);

  return (
    <div className="min-h-screen bg-gray-50">
      {isAuthenticated ? <TopNavBar /> : <PublicNavBar />}

      <main className="pt-24">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-12 text-center">
            <h1 className="mb-4 bg-gradient-to-r from-[#4F46E5] to-[#B10DC9] bg-clip-text text-5xl font-bold text-transparent">
              Find Your Perfect Skill Match
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-gray-600">
              Connect with people who can teach what you want to learn.
            </p>
          </div>

          <div className="mx-auto mb-10 max-w-5xl rounded-2xl bg-white p-4 shadow-lg">
            <div className="grid gap-4 md:grid-cols-[1fr_180px_180px]">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search by name, skill, location, or language"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  className="h-12 pl-12"
                />
              </div>
              <Select value={skillLevel} onValueChange={setSkillLevel}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All levels</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="expert">Expert</SelectItem>
                  <SelectItem value="professional">Professional</SelectItem>
                </SelectContent>
              </Select>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All locations</SelectItem>
                  <SelectItem value="india">India</SelectItem>
                  <SelectItem value="global">Global</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredUsers.map((user) => (
              <article
                key={user.id}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="flex gap-5">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                    <Image
                      src={user.image}
                      alt={user.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-semibold text-gray-900">
                          {user.name}
                        </h2>
                        <p className="text-sm text-gray-500">{user.level}</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        {user.rating}
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {user.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 grid gap-2 text-sm text-gray-600 sm:grid-cols-3">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {user.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {user.availability}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {user.students} students
                      </span>
                    </div>
                    <Button className="mt-5">Connect</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
