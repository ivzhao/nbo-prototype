"use client"

import { useState } from "react"
import {
  ChevronDown,
  ChevronRight,
  Info,
  Loader2,
  Lock,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { type Strategy } from "@/components/accounts/strategies-data"
import { cn } from "@/lib/utils"

const MODELS = [
  { id: "claude-opus-4-6",          label: "Claude Opus 4.6" },
  { id: "claude-sonnet-4-6",        label: "Claude Sonnet 4.6" },
  { id: "claude-haiku-4-5-20251001", label: "Claude Haiku 4.5" },
]

type NboEditorProps = {
  entityName: string
  defaultStrategy: string
  defaultOutcome: string
  strategiesData: Record<string, Strategy>
}

export function NboEditor({ entityName, defaultStrategy, defaultOutcome, strategiesData }: NboEditorProps) {
  const [selectedStrategy, setSelectedStrategy] = useState(defaultStrategy)
  const [prompt, setPrompt] = useState(strategiesData[defaultStrategy]?.prompt ?? "")
  const [promptExpanded, setPromptExpanded] = useState(true)
  const [selectedModel, setSelectedModel] = useState("claude-sonnet-4-6")
  const [generating, setGenerating] = useState(false)
  const [generatedAt, setGeneratedAt] = useState<string | null>(null)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [hasChanges, setHasChanges] = useState(false)

  function handleStrategyChange(key: string) {
    setSelectedStrategy(key)
    setPrompt(strategiesData[key]?.prompt ?? "")
    setGeneratedAt(null)
    setHasChanges(false)
  }

  function handlePromptChange(value: string) {
    setPrompt(value)
    setHasChanges(true)
  }

  function handleSave() {
    setLastSaved(new Date())
    setHasChanges(false)
  }

  function formatSavedTime(date: Date) {
    return date.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
  }

  async function handleGenerate() {
    setGenerating(true)
    await new Promise((r) => setTimeout(r, 1400))
    setGenerating(false)
    setGeneratedAt("just now")
  }

  const selectedModelLabel = MODELS.find((m) => m.id === selectedModel)?.label ?? selectedModel

  return (
    <div className="flex h-full flex-col bg-muted/40">

      {/* Header */}
      <div className="flex-shrink-0 px-6 pb-4 pt-6">

        {/* Title dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-1 text-xl font-semibold text-foreground transition-opacity hover:opacity-70">
              {selectedStrategy}
              <ChevronDown className="h-5 w-5 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-52">
            <DropdownMenuItem>Rename prompt</DropdownMenuItem>
            <DropdownMenuItem className="text-muted-foreground/60" disabled>Save</DropdownMenuItem>
            <DropdownMenuItem>Version history</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Make a copy</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive focus:text-destructive">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Model selector */}
        <div className="mt-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                {selectedModelLabel}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {MODELS.map((model) => (
                <DropdownMenuItem
                  key={model.id}
                  onSelect={() => setSelectedModel(model.id)}
                  className={cn(selectedModel === model.id && "font-medium")}
                >
                  {model.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Save bar */}
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <Lock className="h-3 w-3" />
          <span>{lastSaved ? `Last saved ${formatSavedTime(lastSaved)}` : "Not yet saved"}</span>
          {hasChanges && (
            <>
              <span>•</span>
              <button
                className="font-medium text-foreground underline-offset-2 hover:underline"
                onClick={handleSave}
              >
                Save changes
              </button>
            </>
          )}
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-6 pb-6">

        {/* System Prompt card — expanded */}
        {promptExpanded ? (
          <div className="overflow-hidden rounded-xl border border-border/60 bg-background shadow-sm">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-sm font-medium text-foreground">System prompt</span>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Info className="h-4 w-4" />
                <button
                  onClick={() => setPromptExpanded(false)}
                  className="transition-colors hover:text-foreground"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="px-4 pb-4">
              <Textarea
                value={prompt}
                onChange={(e) => handlePromptChange(e.target.value)}
                className="min-h-[400px] resize-none border-0 bg-transparent p-0 font-mono text-sm leading-relaxed shadow-none focus-visible:ring-0"
                placeholder="Define a role, tone or context…"
              />
            </div>
          </div>
        ) : (
          /* System Prompt card — collapsed */
          <button
            className="w-full overflow-hidden rounded-xl border border-border/60 bg-background px-4 py-3 text-left shadow-sm transition-colors hover:bg-muted/20"
            onClick={() => setPromptExpanded(true)}
          >
            <div className="flex items-center gap-3">
              <span className="flex-shrink-0 text-sm font-medium text-foreground">System prompt</span>
              <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
                {prompt || "Define a role, tone or context…"}
              </span>
              <Info className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
              <ChevronRight className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
            </div>
          </button>
        )}

        {/* Run button */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-muted-foreground">
            {generatedAt ? (
              <>Last run <span className="font-medium text-foreground">{generatedAt}</span></>
            ) : null}
          </span>
          <Button
            size="sm"
            className="gap-1.5"
            onClick={handleGenerate}
            disabled={generating}
          >
            {generating
              ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
              : <Sparkles className="h-3.5 w-3.5" />
            }
            {generating ? "Running…" : generatedAt ? "Re-run" : "Run prompt"}
          </Button>
        </div>

      </div>
    </div>
  )
}
