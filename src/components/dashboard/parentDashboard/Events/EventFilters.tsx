"use client";

import React from "react";
import { Search, Filter, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterState {
  coachName: string;
  location: string;
  league: string;
  team: string;
  ageGroup: string;
}

interface EventFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export const EventFilters = ({
  filters,
  onFiltersChange,
}: EventFiltersProps) => {
  return (
    <div className="p-4 rounded-2xl space-y-4">
      {/* Search */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Coach Name"
            className="pl-9 text-sub-text1"
            value={filters.coachName}
            onChange={(e) =>
              onFiltersChange({ ...filters, coachName: e.target.value })
            }
          />
        </div>

        <Button variant="outline" className="gap-2 text-sub-text1">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {/* Location Filter */}
        <Select
          value={filters.location}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, location: value })
          }
        >
          <SelectTrigger className="text-sub-text1">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <SelectValue placeholder="Location" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="ICE Arena North">ICE Arena North</SelectItem>
              <SelectItem value="ICE Arena South">ICE Arena South</SelectItem>
              <SelectItem value="Downtown Arena">Downtown Arena</SelectItem>
            </div>
          </SelectContent>
        </Select>

        {/* League Filter */}
        <Select
          value={filters.league}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, league: value })
          }
        >
          <SelectTrigger className="text-sub-text1">
            <SelectValue placeholder="League" />
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="all">All Leagues</SelectItem>
              <SelectItem value="Elite League">Elite League</SelectItem>
              <SelectItem value="AAA League">AAA League</SelectItem>
              <SelectItem value="Rep League">Rep League</SelectItem>
            </div>
          </SelectContent>
        </Select>

        {/* Team Filter */}
        <Select
          value={filters.team}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, team: value })
          }
        >
          <SelectTrigger className="text-sub-text1">
            <SelectValue placeholder="Team" />
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="all">All Teams</SelectItem>
              <SelectItem value="Toronto Elite">Toronto Elite</SelectItem>
              <SelectItem value="Team One">Team One</SelectItem>
              <SelectItem value="Team Two">Team Two</SelectItem>
            </div>
          </SelectContent>
        </Select>

        {/* Age Group Filter */}
        <Select
          value={filters.ageGroup}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, ageGroup: value })
          }
        >
          <SelectTrigger className="text-sub-text">
            <SelectValue placeholder="Age Group" />
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="All Age">All Age</SelectItem>
              <SelectItem value="2012">2012</SelectItem>
              <SelectItem value="2010">2010</SelectItem>
              <SelectItem value="2008">2008</SelectItem>
              <SelectItem value="2006">2006</SelectItem>
            </div>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
