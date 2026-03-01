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

  position: string;
  setPosition: (v: string) => void;

  level: string;
  setLevel: (v: string) => void;

  gender: string;
  setGender: (v: string) => void;

  location: string;
  setLocation: (v: string) => void;
}

const PlayersFilterBar = ({
  search,
  setSearch,
  birthYear,
  setBirthYear,
  position,
  setPosition,
  level,
  setLevel,
  gender,
  setGender,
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
            placeholder="Search players..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Button variant="outline" className="gap-2 ">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <Select value={birthYear} onValueChange={setBirthYear}>
          <SelectTrigger>
            <SelectValue placeholder="Birth Year" />
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="all">All Years</SelectItem>
              <SelectItem value="2010">2010</SelectItem>
              <SelectItem value="2011">2011</SelectItem>
              <SelectItem value="2012">2012</SelectItem>
            </div>
          </SelectContent>
        </Select>

        <Select value={position} onValueChange={setPosition}>
          <SelectTrigger>
            <SelectValue placeholder="Position" />
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="all">All Position</SelectItem>
              <SelectItem value="Forward">Forward</SelectItem>
              <SelectItem value="Defense">Defense</SelectItem>
              <SelectItem value="Goalie">Goalie</SelectItem>
            </div>
          </SelectContent>
        </Select>

        <Select value={level} onValueChange={setLevel}>
          <SelectTrigger>
            <SelectValue placeholder="Level" />
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="AAA">AAA</SelectItem>
              <SelectItem value="AA">AA</SelectItem>
            </div>
          </SelectContent>
        </Select>

        <Select value={gender} onValueChange={setGender}>
          <SelectTrigger>
            <SelectValue placeholder="Gender" />
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="all">Select Gender</SelectItem>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
            </div>
          </SelectContent>
        </Select>

        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger>
            <MapPin className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <div className="text-sub-text1">
              <SelectItem value="all">City state </SelectItem>
              <SelectItem value="Toronto">Toronto</SelectItem>
              <SelectItem value="Vancouver">Vancouver</SelectItem>
            </div>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default PlayersFilterBar;
