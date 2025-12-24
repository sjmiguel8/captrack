"use client"

import { useState } from "react"
import { getCelebrityJets } from "@/lib/jet-data"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, Filter, Plane, MapPin, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function BrowsePage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "grounded">("all")
  const [selectedAircraftTypes, setSelectedAircraftTypes] = useState<string[]>([])

  const jets = getCelebrityJets()

  // Get unique aircraft types
  const aircraftTypes = Array.from(new Set(jets.map((j) => j.aircraftType))).sort()

  const filteredJets = jets.filter((jet) => {
    const matchesSearch =
      jet.owner.toLowerCase().includes(search.toLowerCase()) ||
      jet.tailNumber.toLowerCase().includes(search.toLowerCase()) ||
      jet.aircraftType.toLowerCase().includes(search.toLowerCase())

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && jet.isActive) ||
      (statusFilter === "grounded" && !jet.isActive)

    const matchesAircraft = selectedAircraftTypes.length === 0 || selectedAircraftTypes.includes(jet.aircraftType)

    return matchesSearch && matchesStatus && matchesAircraft
  })

  const toggleAircraftType = (type: string) => {
    setSelectedAircraftTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-semibold">Browse Jets</h1>
                <p className="text-sm text-muted-foreground">
                  {filteredJets.length} of {jets.length} jets
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by name, tail number, or aircraft..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-12 rounded-xl bg-muted/50"
            />
          </div>

          <div className="flex gap-3">
            {/* Status Filter */}
            <div className="flex gap-2 bg-muted/50 rounded-xl p-1">
              <Button
                variant={statusFilter === "all" ? "default" : "ghost"}
                size="sm"
                onClick={() => setStatusFilter("all")}
                className="rounded-lg"
              >
                All
              </Button>
              <Button
                variant={statusFilter === "active" ? "default" : "ghost"}
                size="sm"
                onClick={() => setStatusFilter("active")}
                className="rounded-lg"
              >
                Active
              </Button>
              <Button
                variant={statusFilter === "grounded" ? "default" : "ghost"}
                size="sm"
                onClick={() => setStatusFilter("grounded")}
                className="rounded-lg"
              >
                Grounded
              </Button>
            </div>

            {/* Aircraft Type Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-xl h-12 gap-2 bg-transparent">
                  <Filter className="w-4 h-4" />
                  Aircraft Type
                  {selectedAircraftTypes.length > 0 && (
                    <Badge variant="secondary" className="ml-1 rounded-full">
                      {selectedAircraftTypes.length}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <DropdownMenuLabel>Filter by Aircraft</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {aircraftTypes.map((type) => (
                  <DropdownMenuCheckboxItem
                    key={type}
                    checked={selectedAircraftTypes.includes(type)}
                    onCheckedChange={() => toggleAircraftType(type)}
                  >
                    {type}
                  </DropdownMenuCheckboxItem>
                ))}
                {selectedAircraftTypes.length > 0 && (
                  <>
                    <DropdownMenuSeparator />
                    <Button variant="ghost" size="sm" className="w-full" onClick={() => setSelectedAircraftTypes([])}>
                      Clear filters
                    </Button>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredJets.map((jet) => (
            <Card
              key={jet.tailNumber}
              className="overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1">{jet.owner}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Plane className="w-4 h-4" />
                      <span className="font-mono">{jet.tailNumber}</span>
                    </div>
                  </div>
                  {jet.isActive ? (
                    <Badge className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
                      Live
                    </Badge>
                  ) : (
                    <Badge variant="secondary">Grounded</Badge>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Aircraft</span>
                    <span className="font-medium">{jet.aircraftType}</span>
                  </div>

                  {jet.isActive && jet.destination ? (
                    <>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Altitude</span>
                        <span className="font-medium font-mono">{jet.altitude?.toLocaleString()} ft</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Speed</span>
                        <span className="font-medium font-mono">{jet.speed} kts</span>
                      </div>
                      <div className="flex items-start gap-2 pt-2 border-t border-border/50">
                        <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                        <div className="flex-1">
                          <div className="text-xs text-muted-foreground mb-0.5">Destination</div>
                          <div className="text-sm font-medium">{jet.destination}</div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2 border-t border-border/50">
                      <Clock className="w-4 h-4" />
                      <span>Last seen {jet.lastSeen}</span>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredJets.length === 0 && (
          <div className="text-center py-16">
            <Plane className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">No jets found</h3>
            <p className="text-muted-foreground">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
