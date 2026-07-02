// ── Test support: a routeable fetch mock ────────────────────────────────────
// Both the Podscan client and the Anthropic SDK talk to the network via the
// global `fetch`. Stubbing it lets us exercise the real request/parse code
// paths end-to-end without hitting any live API.

export interface MockCall {
  url: string
  method: string
  body: string
}

type Responder = (call: MockCall) => unknown

export function installFetchMock(respond: Responder): { calls: MockCall[]; restore: () => void } {
  const original = globalThis.fetch
  const calls: MockCall[] = []

  globalThis.fetch = (async (input: unknown, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : (input as Request).url
    const method = (init?.method ?? (input as Request)?.method ?? "GET").toUpperCase()
    const body = typeof init?.body === "string" ? init.body : ""
    const call: MockCall = { url, method, body }
    calls.push(call)

    const payload = respond(call)
    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: { "content-type": "application/json", "request-id": "req_test" },
    })
  }) as typeof fetch

  return { calls, restore: () => { globalThis.fetch = original } }
}

/** A valid Anthropic Messages API response wrapping `json` as the text block. */
export function anthropicMessage(json: unknown) {
  return {
    id: "msg_test",
    type: "message",
    role: "assistant",
    model: "claude-opus-4-8",
    content: [{ type: "text", text: JSON.stringify(json) }],
    stop_reason: "end_turn",
    stop_sequence: null,
    usage: { input_tokens: 10, output_tokens: 10 },
  }
}
