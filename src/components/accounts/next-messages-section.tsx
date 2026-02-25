"use client"

import { useRef, useState } from "react"
import { Check, ChevronDown, Copy, Pencil, ThumbsDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

type Message = {
  id: string
  subject: string
  signal: string
  body: string
}

type NextMessagesSectionProps = {
  messages: Message[]
}

const SEQUENCES = ["Expansion Play", "QBR Nurture", "New Business", "Re-engagement"]

function formatSavedAt(date: Date): string {
  const month = date.toLocaleString("en-US", { month: "short" })
  const day = date.getDate()
  const hours = date.getHours()
  const minutes = date.getMinutes().toString().padStart(2, "0")
  const ampm = hours >= 12 ? "PM" : "AM"
  const hour12 = hours % 12 || 12
  return `${month} ${day} at ${hour12}:${minutes} ${ampm}`
}

export function NextMessagesSection({ messages }: NextMessagesSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [savedBodies, setSavedBodies] = useState<Record<string, string>>({})
  const [savedAt, setSavedAt] = useState<Record<string, Date>>({})
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [addedId, setAddedId] = useState<string | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function getSavedBody(msg: Message) {
    return savedBodies[msg.id] ?? msg.body
  }

  function getDraft(msg: Message) {
    return drafts[msg.id] ?? getSavedBody(msg)
  }

  function isDirty(msg: Message) {
    return editingId === msg.id && getDraft(msg) !== getSavedBody(msg)
  }

  function handleToggleExpand(id: string) {
    setExpandedId((prev) => {
      if (prev === id) {
        setEditingId(null)
        return null
      }
      setEditingId(null)
      return id
    })
  }

  function handleEnterEdit(msg: Message) {
    if (drafts[msg.id] === undefined) {
      setDrafts((prev) => ({ ...prev, [msg.id]: getSavedBody(msg) }))
    }
    setEditingId(msg.id)
    setTimeout(() => textareaRef.current?.focus(), 0)
  }

  function handleSave(msg: Message) {
    const body = getDraft(msg)
    setSavedBodies((prev) => ({ ...prev, [msg.id]: body }))
    setSavedAt((prev) => ({ ...prev, [msg.id]: new Date() }))
    setEditingId(null)
  }

  function handleCopy(msg: Message) {
    navigator.clipboard.writeText(getDraft(msg))
    setCopiedId(msg.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  function handleAddToOutreach(msg: Message, sequence: string) {
    void sequence
    setAddedId(msg.id)
    setTimeout(() => setAddedId(null), 2000)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-1.5">
        <p className="text-sm font-semibold text-foreground">
          Next messages
        </p>
        <span className="text-sm font-semibold text-muted-foreground/50">({messages.length})</span>
      </div>

      <div className="flex flex-col gap-2">
        {messages.map((msg, i) => {
          const isExpanded = expandedId === msg.id
          const isEditing = editingId === msg.id
          const dirty = isDirty(msg)
          const isCopied = copiedId === msg.id
          const isAdded = addedId === msg.id
          const lastSaved = savedAt[msg.id]

          return (
            <div
              key={msg.id}
              className={cn(
                "rounded-lg border bg-muted/30 transition-all",
                // FIX 4: expanded card gets shadow + slightly stronger border for clear differentiation
                isExpanded ? "bg-background shadow-sm border-border/80" : "border-border/60"
              )}
            >
              {/* Header — always visible */}
              <div className="flex items-start gap-3 px-4 pt-3 pb-2">
                {/* FIX 5: number opacity bumped from /40 → /60 for legibility */}
                <span className="mt-0.5 w-4 flex-shrink-0 text-xs font-medium tabular-nums text-muted-foreground/60">
                  {i + 1}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-sm font-semibold text-foreground leading-snug">
                    {msg.subject}
                  </span>
                  {/* FIX 3: signal line — text-xs at full muted-foreground, not shrunken/faded */}
                  {!isExpanded && (
                    <span className="text-xs text-muted-foreground leading-relaxed">
                      {msg.signal}
                    </span>
                  )}
                </div>
              </div>

              {/* Expanded body */}
              {isExpanded && (
                <div className="pb-1 pl-11 pr-4">
                  {isEditing ? (
                    /* FIX 1 (edit mode): textarea with consistent container styling */
                    <Textarea
                      ref={textareaRef}
                      value={getDraft(msg)}
                      onChange={(e) =>
                        setDrafts((prev) => ({ ...prev, [msg.id]: e.target.value }))
                      }
                      className="min-h-[120px] resize-none border-border/50 bg-muted/20 text-sm leading-relaxed shadow-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                  ) : (
                    /* FIX 1 (view mode): persistent container + pencil icon signals editability */
                    <div
                      onClick={() => handleEnterEdit(msg)}
                      className="group relative cursor-text rounded-md border border-border/50 bg-muted/20 px-3 py-2.5 text-sm leading-relaxed text-foreground transition-colors hover:bg-muted/30"
                    >
                      {getSavedBody(msg)}
                      <Pencil className="absolute right-2.5 top-2.5 h-3 w-3 text-muted-foreground/25 transition-colors group-hover:text-muted-foreground/60" />
                    </div>
                  )}

                  {lastSaved && !isEditing && (
                    <p className="mt-1 px-1 text-[11px] text-muted-foreground/50">
                      Last saved {formatSavedAt(lastSaved)}
                    </p>
                  )}
                </div>
              )}

              {/* Action row — left at pl-11 to align with subject text, not number */}
              <div className="flex items-center justify-between pl-11 pr-4 pb-3 pt-1.5">
                {/* Left — card-level actions: expand/dismiss/save */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleExpand(msg.id)}
                    className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {isExpanded ? "Collapse" : "See message"}
                    <ChevronDown
                      className={cn(
                        "h-3 w-3 transition-transform",
                        isExpanded && "rotate-180"
                      )}
                    />
                  </button>

                  {/* FIX 2: thumbs down moved left — grouped with expand (both are card-level decisions) */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 text-muted-foreground/40 hover:text-muted-foreground"
                    title="Not relevant"
                  >
                    <ThumbsDown className="h-3 w-3" />
                  </Button>

                  {dirty && (
                    <button
                      onClick={() => handleSave(msg)}
                      className="text-xs text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground"
                    >
                      Save changes
                    </button>
                  )}
                </div>

                {/* Right — message-use actions: copy and send */}
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground"
                    onClick={() => handleCopy(msg)}
                  >
                    {isCopied ? (
                      <><Check className="h-3.5 w-3.5 text-emerald-500" /><span className="text-emerald-500">Copied</span></>
                    ) : (
                      <><Copy className="h-3.5 w-3.5" />Copy</>
                    )}
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 gap-1 px-2.5 text-xs"
                      >
                        {isAdded ? (
                          <><Check className="h-3.5 w-3.5 text-emerald-500" /><span className="text-emerald-500">Added</span></>
                        ) : (
                          <>Add to outreach <ChevronDown className="h-3 w-3" /></>
                        )}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {SEQUENCES.map((seq) => (
                        <DropdownMenuItem
                          key={seq}
                          onSelect={() => handleAddToOutreach(msg, seq)}
                          className="text-sm"
                        >
                          {seq}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
