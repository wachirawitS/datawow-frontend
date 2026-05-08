'use client';

import { useState } from 'react';
import Toast from '@/components/ui/Toast';
import DeleteDialog from '@/components/ui/DeleteDialog';

interface Concert {
  id: number;
  name: string;
  description: string;
  totalSeats: number;
}

const INITIAL_CONCERTS: Concert[] = [
  {
    id: 1,
    name: 'Concert Name 1',
    description:
      'Lorem ipsum dolor sit amet consectetur. Elit purus nam gravida porttitor nibh urna sit ornare a. Proin dolor morbi id ornare aenean non. Fusce dignissim turpis sed non est orci sed in. Blandit ut purus nunc sed donec commodo morbi diam scelerisque.',
    totalSeats: 500,
  },
  {
    id: 2,
    name: 'Concert Name 2',
    description:
      'Lorem ipsum dolor sit amet consectetur. Elit purus nam gravida porttitor nibh urna sit ornare a.',
    totalSeats: 200,
  },
];

function PersonIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function AwardIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

function XCircleIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}

function SaveIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
      <polyline points="17 21 17 13 7 13 7 21" />
      <polyline points="7 3 7 8 15 8" />
    </svg>
  );
}

export default function AdminHomePage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'create'>('overview');
  const [concerts, setConcerts] = useState<Concert[]>(INITIAL_CONCERTS);
  const [deleteTarget, setDeleteTarget] = useState<Concert | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', seats: '500', description: '' });

  const totalSeats = concerts.reduce((sum, c) => sum + c.totalSeats, 0);

  function handleDelete(concert: Concert) {
    setDeleteTarget(concert);
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    setConcerts((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    setDeleteTarget(null);
    setToast('Delete successfully');
  }

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const newConcert: Concert = {
      id: Date.now(),
      name: form.name,
      description: form.description,
      totalSeats: parseInt(form.seats) || 0,
    };
    setConcerts((prev) => [...prev, newConcert]);
    setForm({ name: '', seats: '500', description: '' });
    setActiveTab('overview');
    setToast('Create successfully');
  }

  return (
    <div className="p-8">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      {deleteTarget && (
        <DeleteDialog
          concertName={deleteTarget.name}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={confirmDelete}
        />
      )}

      {/* Stats cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-primary rounded-xl p-6 flex flex-col items-center gap-2 text-white">
          <PersonIcon />
          <span className="text-sm">Total of seats</span>
          <span className="text-4xl font-bold">{totalSeats}</span>
        </div>
        <div className="bg-teal rounded-xl p-6 flex flex-col items-center gap-2 text-white">
          <AwardIcon />
          <span className="text-sm">Reserve</span>
          <span className="text-4xl font-bold">120</span>
        </div>
        <div className="bg-danger rounded-xl p-6 flex flex-col items-center gap-2 text-white">
          <XCircleIcon />
          <span className="text-sm">Cancel</span>
          <span className="text-4xl font-bold">12</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 pb-3 text-sm font-medium border-b-2 -mb-px transition-colors ${
            activeTab === 'overview'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('create')}
          className={`px-4 pb-3 text-sm font-medium border-b-2 -mb-px transition-colors ${
            activeTab === 'create'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Create
        </button>
      </div>

      {/* Overview tab */}
      {activeTab === 'overview' && (
        <div className="flex flex-col gap-4">
          {concerts.map((concert) => (
            <div key={concert.id} className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-primary mb-3">{concert.name}</h3>
              <hr className="border-gray-200 mb-4" />
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{concert.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-600">
                  <PersonIcon className="w-5 h-5" />
                  <span className="text-sm">{concert.totalSeats.toLocaleString()}</span>
                </div>
                <button
                  onClick={() => handleDelete(concert)}
                  className="flex items-center gap-2 bg-danger text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <TrashIcon />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create tab */}
      {activeTab === 'create' && (
        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <h2 className="text-2xl font-semibold text-primary mb-4">Create</h2>
          <hr className="border-gray-200 mb-6" />

          <form onSubmit={handleCreate} className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Concert Name</label>
                <input
                  type="text"
                  placeholder="Please input concert name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Total of seat</label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2.5 gap-2 focus-within:border-primary transition-colors">
                  <input
                    type="number"
                    placeholder="500"
                    value={form.seats}
                    onChange={(e) => setForm({ ...form, seats: e.target.value })}
                    className="flex-1 outline-none text-sm"
                    required
                    min="1"
                  />
                  <PersonIcon className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                placeholder="Please input description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary transition-colors resize-none"
                required
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <SaveIcon />
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
