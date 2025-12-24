"use client"

import { useState, useEffect } from "react"
import { getCelebrityJets } from "@/lib/jet-data"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plane, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

interface JetListProps {
  selectedJet: string | null
  onSelectJet: (tailNumber: string) => void
}

export function JetList({ selectedJet, onSelectJet }: JetListProps) {
  const [search, setSearch] = useState("")
  const [, setUpdateTrigger] = useState(0)
  const jets = getCelebrityJets()

  useEffect(() => {
    const interval = setInterval(() => {
      setUpdateTrigger((prev) => prev + 1)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const filteredJets = jets.filter(
    (jet) =>
      jet.owner.toLowerCase().includes(search.toLowerCase()) ||
      jet.tailNumber.toLowerCase().includes(search.toLowerCase()) ||
      jet.aircraftType.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border/40">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search jets, owners, or types..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-11 h-11 rounded-xl bg-background border-border/50"
          />
        </div>
      </div>

      {/* Jet List */}
      <div className="flex-1 overflow-y-auto">
        {filteredJets.map((jet) => (
          <button
            key={jet.tailNumber}
            onClick={() => onSelectJet(jet.tailNumber)}
            className={cn(
              "w-full p-4 border-b border-border/40 text-left hover:bg-accent/50 transition-all duration-200",
              selectedJet === jet.tailNumber && "bg-accent/70",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <h3 className="font-semibold truncate">{jet.owner}</h3>
                  {jet.isActive && (
                    <Badge className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20 text-xs px-2 py-0">
                      Live
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1.5">
                  <Plane className="w-3.5 h-3.5" />
                  <span className="font-mono text-xs">{jet.tailNumber}</span>
                  <span className="text-xs">•</span>
                  <span className="truncate text-xs">{jet.aircraftType}</span>
                </div>
                {jet.isActive && jet.destination ? (
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5" />
                    <span className="truncate">→ {jet.destination}</span>
                  </div>
                ) : (
                  <div className="text-xs text-muted-foreground">Last seen: {jet.lastSeen}</div>
                )}
              </div>
              <div className="text-right">
                <div className="text-sm font-mono tabular-nums text-muted-foreground">
                  {jet.altitude ? `${jet.altitude.toLocaleString()} ft` : "Grounded"}
                </div>
                {jet.speed && <div className="text-xs text-muted-foreground tabular-nums">{jet.speed} kts</div>}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
