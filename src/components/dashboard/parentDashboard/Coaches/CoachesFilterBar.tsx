"use client";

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

interface Props {
  search: string;
  setSearch: (v: string) => void;

  birthYear: string;
  setBirthYear: (v: string) => void;

  league: string;
  setLeague: (v: string) => void;

  team: string;
  setTeam: (v: string) => void;

  location: string;
  setLocation: (v: string) => void;
}

const CoachesFilterBar = ({
  search,
  setSearch,
  birthYear,
  setBirthYear,
  league,
  setLeague,
  team,
  setTeam,
  location,
  setLocation,
}: Props) => {
  return (
    <div className="bg-[#E5E7EB]/50 p-4 rounded-2xl space-y-4">
      {/* Search */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Coach Name"
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger>
            <MapPin className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="all">All Cities</SelectItem>
              <SelectItem value="Las Vegas">Las Vegas</SelectItem>
              <SelectItem value="Toronto">Toronto</SelectItem>
            </div>
          </SelectContent>
        </Select>

        <Select value={league} onValueChange={setLeague}>
          <SelectTrigger>
            <SelectValue placeholder="League" />
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="all">All Leagues</SelectItem>
              <SelectItem value="Lalage">Lalage</SelectItem>
              <SelectItem value="Ontario League">Ontario League</SelectItem>
              <SelectItem value="Local League">Local League</SelectItem>
            </div>
          </SelectContent>
        </Select>

        <Select value={team} onValueChange={setTeam}>
          <SelectTrigger>
            <SelectValue placeholder="Team" />
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="all">All Teams</SelectItem>
              <SelectItem value="Vegas Golden Knights">
                Vegas Golden Knights
              </SelectItem>
              <SelectItem value="Toronto Stars">Toronto Stars</SelectItem>
              <SelectItem value="Maple Leafs II">Maple Leafs II</SelectItem>
            </div>
          </SelectContent>
        </Select>

        <Select value={birthYear} onValueChange={setBirthYear}>
          <SelectTrigger>
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="all">All Years</SelectItem>
              <SelectItem value="1990">1990</SelectItem>
              <SelectItem value="1985">1985</SelectItem>
              <SelectItem value="1978">1978</SelectItem>
            </div>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default CoachesFilterBar;
