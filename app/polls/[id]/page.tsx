'use client';

import withAuth from '@/app/components/withAuth';

function PollPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Poll Details</h1>
      <p>Details for poll {params.id}</p>
    </div>
  );
}

export default withAuth(PollPage);
