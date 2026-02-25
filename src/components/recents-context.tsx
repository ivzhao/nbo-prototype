"use client"

import { createContext, useContext, useEffect, useState } from "react"

type RecentAccount = {
  slug: string
  name: string
  domain: string
}

type RecentsContextType = {
  recents: RecentAccount[]
  addRecent: (account: RecentAccount) => void
}

const RecentsContext = createContext<RecentsContextType>({
  recents: [],
  addRecent: () => {},
})

export function RecentsProvider({ children }: { children: React.ReactNode }) {
  const [recents, setRecents] = useState<RecentAccount[]>([])

  useEffect(() => {
    const stored = localStorage.getItem("nbo-recents")
    if (stored) setRecents(JSON.parse(stored))
  }, [])

  function addRecent(account: RecentAccount) {
    setRecents((prev) => {
      const filtered = prev.filter((r) => r.slug !== account.slug)
      const next = [account, ...filtered].slice(0, 3)
      localStorage.setItem("nbo-recents", JSON.stringify(next))
      return next
    })
  }

  return (
    <RecentsContext.Provider value={{ recents, addRecent }}>
      {children}
    </RecentsContext.Provider>
  )
}

export function useRecents() {
  return useContext(RecentsContext)
}
