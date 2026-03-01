"use client";

import React, { useState, useMemo } from "react";
import { PrivacyBadge } from "../../../../components/dashboard/parentDashboard/Events/PrivacyBadge";
import { EventFilters } from "../../../../components/dashboard/parentDashboard/Events/EventFilters";
import { EventsGrid } from "../../../../components/dashboard/parentDashboard/Events/EventsGrid";

interface Event {
  id: string;
  coachName: string;
  date: string;
  location: string;
  time: string;
  ageGroup: string;
  team: string;
  teamLogo: string; // Added to match your state
  organizer: string;
  teamDetails: string;
  socialMedia: string;
  rsvp: "going" | "notGoing" | null;
}

interface FilterState {
  coachName: string;
  location: string;
  league: string;
  team: string;
  ageGroup: string;
}

const EventsPage = () => {
  const [events, setEvents] = useState<Event[]>([
    {
      id: "1",
      coachName: "Jake THOMPSON",
      date: "Jan 15, 2026",
      location: "ICE Arena North",
      time: "6:00 PM-8PM",
      ageGroup: "2012",
      team: "Toronto Elite AAA",
      teamLogo: "/newasset/event/demoLogo1.png",
      organizer: "Toronto Elite AAA",
      teamDetails: "Team Details",
      socialMedia: "Social media",
      rsvp: null,
    },

    {
      id: "2",
      coachName: "Jake THOMPSON",
      date: "Jan 15, 2026",
      location: "ICE Arena North",
      time: "6:00 PM-8PM",
      ageGroup: "2012",
      team: "Toronto Elite AAA",
      teamLogo: "/newasset/event/demoLogo1.png",
      organizer: "Toronto Elite AAA",
      teamDetails: "Team Details",
      socialMedia: "Social media",
      rsvp: null,
    },
  ]);

  const [filters, setFilters] = useState<FilterState>({
    coachName: "",
    location: "",
    league: "",
    team: "",
    ageGroup: "All Age",
  });

  // Handle RSVP toggle
  const handleRsvp = (eventId: string, response: "going" | "notGoing") => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === eventId
          ? { ...event, rsvp: event.rsvp === response ? null : response }
          : event,
      ),
    );
  };

  // Logic: Filter the events based on state
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchCoach = event.coachName
        .toLowerCase()
        .includes(filters.coachName.toLowerCase());
      const matchLocation = event.location
        .toLowerCase()
        .includes(filters.location.toLowerCase());
      const matchAge =
        filters.ageGroup === "All Age" || event.ageGroup === filters.ageGroup;
      // You can add league/team matching here as well

      return matchCoach && matchLocation && matchAge;
    });
  }, [events, filters]);

  return (
    <div className="min-h-screen p-6 lg:p-10 bg-transparent text-slate-50">
      {/* Header */}
      <div className="relative z-10 pb-5">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Events & RSVP
        </h2>
        <p className="text-sub-text1/80 font-medium">
          Browse and register for tryouts, camps, and ID skates.
        </p>
      </div>

      <div className="space-y-8">
        {/* Privacy Protected Badge */}
        <PrivacyBadge />

        {/* Filters Section */}
        <div className="bg-[#E5E7EB]/50 p-6 rounded-xl border border-white/5 shadow-sm">
          <EventFilters
            filters={filters}
            onFiltersChange={(newFilters) => setFilters(newFilters)}
          />
        </div>

        {/* Result Stats */}
        <div className="flex justify-between items-center text-sub-text1 px-2">
          <p className="text-sm text-secondary-foreground">
            Showing{" "}
            <span className="text-white font-medium">
              {filteredEvents.length}
            </span>{" "}
            results
          </p>
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <EventsGrid events={filteredEvents} onRsvp={handleRsvp} />
        ) : (
          <div className="py-20 text-center bg-secondary/10 rounded-2xl border-2 border-dashed border-white/10">
            <p className="text-slate-400">
              No events found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsPage;
