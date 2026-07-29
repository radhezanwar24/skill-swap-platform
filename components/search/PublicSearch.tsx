"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Filter, Search, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type SearchResult = {
  id: string;
  title: string;
  type: "skill" | "course" | "user";
  description: string;
  tags: string[];
  thumbnail: string;
  rating: number;
  students: number;
  level: "Beginner" | "Intermediate" | "Advanced";
};

const RESULTS: SearchResult[] = [
  {
    id: "web-development",
    title: "Web Development Fundamentals",
    type: "course",
    description:
      "Learn HTML, CSS, JavaScript, and React through practical frontend projects.",
    tags: ["React", "JavaScript", "HTML/CSS"],
    thumbnail: "/thumbnails/web-dev.jpg",
    rating: 4.8,
    students: 1240,
    level: "Beginner",
  },
  {
    id: "photography",
    title: "Digital Photography Masterclass",
    type: "skill",
    description:
      "Practice composition, lighting, and editing techniques for better photos.",
    tags: ["Photography", "Editing", "Composition"],
    thumbnail: "/thumbnails/photography.jpg",
    rating: 4.9,
    students: 856,
    level: "Intermediate",
  },
  {
    id: "data-science",
    title: "Data Science & Analytics",
    type: "course",
    description:
      "Explore Python, statistics, machine learning, and real-world analysis workflows.",
    tags: ["Python", "ML", "Statistics"],
    thumbnail: "/thumbnails/data-science.jpg",
    rating: 4.7,
    students: 932,
    level: "Advanced",
  },
];

export default function PublicSearch() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return RESULTS;

    return RESULTS.filter((result) => {
      return (
        result.title.toLowerCase().includes(query) ||
        result.description.toLowerCase().includes(query) ||
        result.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }, [searchQuery]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-6">
      <div className="mb-12 text-center">
        <h1 className="mb-2 text-4xl font-bold text-gray-900">
          Find Your Next Skill
        </h1>
        <p className="text-gray-500">
          Discover courses, skills, and people who can help you learn faster.
        </p>
      </div>

      <form
        className="mx-auto mb-12 flex max-w-2xl gap-4"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search for skills, courses, or instructors..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="h-12 rounded-2xl border-gray-200 pl-12 text-lg focus:border-primary focus:ring-primary"
          />
        </div>
        <Button
          type="button"
          variant="outline"
          className="h-12 rounded-2xl border-gray-200 px-6 transition-colors hover:border-primary hover:text-primary"
        >
          <Filter className="mr-2 h-5 w-5" />
          Filter
        </Button>
      </form>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredResults.map((result) => (
          <Card key={result.id} className="overflow-hidden">
            <div className="relative h-44 bg-gray-100">
              <Image
                src={result.thumbnail}
                alt={result.title}
                fill
                className="object-cover"
              />
            </div>
            <CardHeader>
              <div className="mb-2 flex items-center justify-between">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium uppercase text-primary">
                  {result.type}
                </span>
                <span className="text-sm text-gray-500">{result.level}</span>
              </div>
              <CardTitle>{result.title}</CardTitle>
              <CardDescription>{result.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex flex-wrap gap-2">
                {result.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {result.rating}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {result.students.toLocaleString()} learners
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
