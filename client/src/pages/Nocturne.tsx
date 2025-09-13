import React from "react";
import {
  mockUser,
  dreamDiaries,
  whispers,
  mindMazes,
  nightCircles,
  midnightCafePosts,
} from "@/lib/nocturne-mock-data";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Moon,
  MessageSquare,
  Puzzle,
  Users,
  Coffee,
  Star,
} from "lucide-react";

const Nocturne = () => {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-black via-gray-900 to-indigo-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold tracking-wider text-glow">
            Nocturne
          </h1>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: User Profile */}
          <aside className="lg:col-span-1 space-y-8">
            <Card className="bg-white/5 border-0 text-white">
              <CardHeader className="flex flex-row items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name} />
                  <AvatarFallback>{mockUser.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-2xl text-glow">
                    {mockUser.name}
                  </CardTitle>
                  <p className="text-indigo-300">{mockUser.email}</p>
                </div>
              </CardHeader>
            </Card>
          </aside>

          {/* Right Column: Content Feed */}
          <div className="lg:col-span-2 space-y-8">
            {/* Dream Diaries */}
            <Card className="bg-white/5 border-0 text-white card-glow">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Moon className="mr-3 text-yellow-300" /> Dream Diaries
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {dreamDiaries.map((dream) => (
                  <div key={dream.id} className="p-4 bg-black/20 rounded-lg">
                    <p className="text-gray-300">{dream.text}</p>
                    <p className="text-right text-xs text-gray-500 mt-2">
                      {dream.timestamp}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Whispers */}
            <Card className="bg-white/5 border-0 text-white card-glow">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <MessageSquare className="mr-3 text-blue-300" /> Whispers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {whispers.map((whisper) => (
                  <div
                    key={whisper.id}
                    className="p-3 bg-black/20 rounded-lg italic"
                  >
                    "{whisper.text}"
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Mind Maze */}
            <Card className="bg-white/5 border-0 text-white card-glow">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Puzzle className="mr-3 text-green-300" /> Mind Maze
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mindMazes.map((maze) => (
                  <div key={maze.id} className="p-4 bg-black/20 rounded-lg">
                    <p className="font-semibold text-green-200">
                      {maze.type === "puzzle"
                        ? "Puzzle:"
                        : "Food for Thought:"}
                    </p>
                    <p className="text-gray-300 mt-1">{maze.text}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Night Circles */}
            <Card className="bg-white/5 border-0 text-white card-glow">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Users className="mr-3 text-pink-300" /> Night Circles
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {nightCircles.map((circle) => (
                  <div
                    key={circle.id}
                    className="relative rounded-lg overflow-hidden h-32"
                  >
                    <img
                      src={circle.imageUrl}
                      alt={circle.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-3">
                      <h3 className="font-bold text-white">{circle.name}</h3>
                      <p className="text-xs text-gray-300">
                        {circle.members} members
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Midnight Café */}
            <Card className="bg-white/5 border-0 text-white card-glow">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Coffee className="mr-3 text-amber-300" /> Midnight Café
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {midnightCafePosts.map((post) => (
                  <div key={post.id} className="p-4 bg-black/20 rounded-lg">
                    <p className="text-gray-300">{post.text}</p>
                    <p className="text-right text-xs text-amber-200 mt-2">
                      - {post.author}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Nocturne;
