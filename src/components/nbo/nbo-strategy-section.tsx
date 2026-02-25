"use client"

import { useState } from "react"
import { ChevronDown, Pencil } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet"
import { NboEditor } from "@/components/nbo/nbo-editor"
import { type Strategy } from "@/components/accounts/strategies-data"
import { cn } from "@/lib/utils"

type NboStrategySectionProps = {
  entityName: string
  defaultStrategy: string
  defaultOutcome: string
  strategiesData: Record<string, Strategy>
}

export function NboStrategySection({
  entityName,
  defaultStrategy,
  defaultOutcome,
  strategiesData,
}: NboStrategySectionProps) {
  const [selectedStrategy, setSelectedStrategy] = useState(defaultStrategy)
  const [sheetOpen, setSheetOpen] = useState(false)

  const strategy = strategiesData[selectedStrategy]

  return (
    <>
      <div className="flex flex-col gap-4">

        {/* Header row */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-foreground">
            Next best actions
          </p>
          <div className="flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground"
                >
                  via {selectedStrategy}
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {Object.keys(strategiesData).map((key) => (
                  <DropdownMenuItem
                    key={key}
                    onSelect={() => setSelectedStrategy(key)}
                    className={cn(selectedStrategy === key && "font-medium")}
                  >
                    {key}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground"
              onClick={() => setSheetOpen(true)}
            >
              <Pencil className="h-3 w-3" />
              Customize
            </Button>
          </div>
        </div>

        {/* Outcomes ranked list */}
        <div className="overflow-hidden rounded-lg border border-border/70">
          {strategy?.outcomes.map((outcome, i) => {
            const isRecommended = i === 0
            return (
              <div
                key={outcome.slug}
                className={cn(
                  "flex flex-col gap-1 px-4 py-3",
                  i > 0 && "border-t border-border/50",
                  isRecommended && "bg-muted/40"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={cn(
                        "h-2 w-2 flex-shrink-0 rounded-full",
                        isRecommended ? "bg-foreground" : "bg-muted-foreground/25"
                      )}
                    />
                    <span
                      className={cn(
                        "text-sm",
                        isRecommended
                          ? "font-semibold text-foreground"
                          : "font-medium text-foreground/60"
                      )}
                    >
                      {outcome.name}
                    </span>
                  </div>
                </div>
                <p
                  className={cn(
                    "ml-[18px] text-xs leading-relaxed",
                    isRecommended ? "text-muted-foreground" : "text-muted-foreground/60"
                  )}
                >
                  {outcome.description}
                </p>
              </div>
            )
          })}
        </div>

      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent
          side="right"
          className="flex w-[600px] flex-col p-0 sm:max-w-[600px]"
        >
          <SheetTitle className="sr-only">Next Best Actions — {entityName}</SheetTitle>
          <NboEditor
            entityName={entityName}
            defaultStrategy={selectedStrategy}
            defaultOutcome={defaultOutcome}
            strategiesData={strategiesData}
          />
        </SheetContent>
      </Sheet>
    </>
  )
}
