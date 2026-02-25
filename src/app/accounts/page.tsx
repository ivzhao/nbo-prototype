"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { Account, columns } from "@/components/accounts/columns"
import { DataTable } from "@/components/accounts/data-table"
import { accounts as initialAccounts } from "@/components/accounts/mock-data"

export default function AccountsPage() {
  const router = useRouter()
  const [accounts, setAccounts] = useState<Account[]>(initialAccounts)
  const [regeneratingAccounts, setRegeneratingAccounts] = useState<Set<string>>(new Set())

  function handleStrategyChange(accountName: string, newStrategy: string) {
    // Immediately update strategy and mark as regenerating
    setAccounts((prev) =>
      prev.map((a) => a.account === accountName ? { ...a, strategy: newStrategy } : a)
    )
    setRegeneratingAccounts((prev) => new Set(prev).add(accountName))

    // Simulate AI regeneration delay, then update outcome
    setTimeout(() => {
      setAccounts((prev) =>
        prev.map((a) => {
          if (a.account !== accountName) return a
          const newOutcomes = a.strategyOutcomes[newStrategy]
          return newOutcomes
            ? { ...a, outcome: newOutcomes.outcome, alternativeOutcomes: newOutcomes.alternativeOutcomes }
            : a
        })
      )
      setRegeneratingAccounts((prev) => {
        const next = new Set(prev)
        next.delete(accountName)
        return next
      })
    }, 1500)
  }

  function handleRowClick(account: Account) {
    const slug = account.account.toLowerCase().replace(/\s+/g, "-")
    router.push(`/accounts/${slug}`)
  }

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex h-[48px] flex-shrink-0 items-center px-8">
        <h1 className="text-lg font-semibold tracking-tight">Accounts</h1>
      </div>
      <div className="flex-1 overflow-y-auto px-8 pb-8 pt-4">
        <DataTable
          columns={columns}
          data={accounts}
          onStrategyChange={handleStrategyChange}
          regeneratingAccounts={regeneratingAccounts}
          onRowClick={handleRowClick}
        />
      </div>
    </div>
  )
}
