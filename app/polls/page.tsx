'use client';

import Link from 'next/link';
import { useState } from 'react';

// Mock data for polls
const MOCK_POLLS = [
  { id: '1', title: 'Favorite Programming Language', votes: 120, created: '2023-05-15' },
  { id: '2', title: 'Best Frontend Framework', votes: 85, created: '2023-05-20' },
  { id: '3', title: 'Most Important Developer Skill', votes: 64, created: '2023-05-25' },
];

export default function PollsPage() {
  const [polls, setPolls] = useState(MOCK_POLLS);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Available Polls</h1>
        <Link 
          href="/polls/create" 
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Create New Poll
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {polls.map((poll) => (
          <div key={poll.id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold mb-2">{poll.title}</h2>
            <div className="flex justify-between text-sm text-gray-500">
              <span>{poll.votes} votes</span>
              <span>Created: {poll.created}</span>
            </div>
            <div className="mt-4">
              <Link 
                href={`/polls/${poll.id}`} 
                className="text-blue-600 hover:underline"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}