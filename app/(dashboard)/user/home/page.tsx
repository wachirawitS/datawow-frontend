'use client';

import { useState } from 'react';
import Toast from '@/components/ui/Toast';

interface Concert {
  id: number;
  name: string;
  description: string;
  totalSeats: number;
  reserved: boolean;
}

const INITIAL_CONCERTS: Concert[] = [
  {
    id: 1,
    name: 'Concert Name',
    description:
      'Lorem ipsum dolor sit amet consectetur. Elit purus nam gravida porttitor nibh urna sit ornare a. Proin dolor morbi id ornare aenean non. Fusce dignissim turpis sed non est orci sed in. Blandit ut purus nunc sed donec commodo morbi diam scelerisque.',
    totalSeats: 500,
    reserved: true,
  },
  {
    id: 2,
    name: 'Concert Name',
    description:
      'Lorem ipsum dolor sit amet consectetur. Elit purus nam gravida porttitor nibh urna sit ornare a. Proin dolor morbi id ornare aenean non. Fusce dignissim turpis sed non est orci sed in. Blandit ut purus nunc sed donec commodo morbi diam scelerisque.',
    totalSeats: 2000,
    reserved: false,
  },
];

function PersonIcon() {
  return (
    <svg className="w-5 h-5 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export default function UserHomePage() {
  const [concerts, setConcerts] = useState<Concert[]>(INITIAL_CONCERTS);
  const [toast, setToast] = useState<string | null>(null);

  function handleReserve(id: number) {
    setConcerts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, reserved: true } : c))
    );
    setToast('Reserved successfully');
  }

  function handleCancel(id: number) {
    setConcerts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, reserved: false } : c))
    );
    setToast('Cancelled successfully');
  }

  return (
    <div className="p-8">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="flex flex-col gap-4">
        {concerts.map((concert) => (
          <div key={concert.id} className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-primary mb-3">{concert.name}</h3>
            <hr className="border-gray-200 mb-4" />
            <p className="text-gray-600 text-sm leading-relaxed mb-4">{concert.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-600">
                <PersonIcon />
                <span className="text-sm">{concert.totalSeats.toLocaleString()}</span>
              </div>
              {concert.reserved ? (
                <button
                  onClick={() => handleCancel(concert.id)}
                  className="bg-danger text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Cancel
                </button>
              ) : (
                <button
                  onClick={() => handleReserve(concert.id)}
                  className="bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Reserve
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
