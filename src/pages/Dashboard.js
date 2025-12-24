import React from 'react';
import { Users, Calendar, Clock } from 'lucide-react';
import StatsCard from '../components/Dashboard/StatsCard';
import VolunteerChart from '../components/Dashboard/VolunteerChart';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const { state } = useApp();

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Total Active Volunteers"
          value={state.stats.totalVolunteers}
          icon={Users}
          color="emerald"
        />
        <StatsCard
          title="Upcoming Events"
          value={state.stats.upcomingEvents}
          icon={Calendar}
          color="blue"
        />
        <StatsCard
          title="Hours Logged this Month"
          value={state.stats.hoursThisMonth}
          icon={Clock}
          color="purple"
        />
      </div>

      {/* Chart */}
      <VolunteerChart />

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Activity
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div className="flex items-center">
              <div className="h-2 w-2 bg-emerald-500 rounded-full mr-3"></div>
              <span className="text-sm text-gray-700">New volunteer Sarah Johnson registered</span>
            </div>
            <span className="text-xs text-gray-500">2 hours ago</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div className="flex items-center">
              <div className="h-2 w-2 bg-blue-500 rounded-full mr-3"></div>
              <span className="text-sm text-gray-700">Weekend Shelter Cleaning event updated</span>
            </div>
            <span className="text-xs text-gray-500">4 hours ago</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center">
              <div className="h-2 w-2 bg-purple-500 rounded-full mr-3"></div>
              <span className="text-sm text-gray-700">Mike Chen completed 8 hours of volunteering</span>
            </div>
            <span className="text-xs text-gray-500">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}