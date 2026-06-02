"use client"
import { useEffect } from "react"
import { generateMockResponses } from "@/lib/mockLLM"
import { useState } from "react"
export default function Home() {
  const [systemPrompt, setSystemPrompt] = useState("")
  const [userPrompt, setUserPrompt] = useState("")
  const [outputs, setOutputs] = useState<string[]>([])
  const [temperature, setTemperature] = useState(0.7)
  const [savedPrompts, setSavedPrompts] = useState<any[]>([])
  function generateResponse() {
  const responses = generateMockResponses(
    userPrompt,
    temperature
  )
  setOutputs(responses)
}
function savePrompt() {
  const newPrompt = {
    id: Date.now(),
    systemPrompt,
    userPrompt,
    temperature
  }

  const updated = [...savedPrompts, newPrompt]

  setSavedPrompts(updated)
  localStorage.setItem("prompts", JSON.stringify(updated))
}

useEffect(() => {
  const stored = localStorage.getItem("prompts")

  if (stored) {
    setSavedPrompts(JSON.parse(stored))
  }
}, [])


  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">
        Smart Prompt Playground
      </h1>

      <div className="grid grid-cols-2 gap-6">

        {/* LEFT */}
        <div className="bg-white p-6 rounded-xl shadow">

          <div className="mb-4">
            <h2 className="font-semibold mb-2">System Prompt</h2>

            <textarea
              className="w-full h-24 border p-3 rounded-lg"
              placeholder="e.g. You are a strict coding tutor"
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
            />
          </div>

          <div>
            <h2 className="font-semibold mb-2">User Prompt</h2>

            <textarea
              className="w-full h-32 border p-3 rounded-lg"
              placeholder="e.g. Explain React hooks"
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
            />
          </div>

          <div className="mt-4">
           <label className="block mb-2 font-semibold">
           Temperature: {temperature}
           </label>

          <input
           type="range"
           min="0"
           max="1"
           step="0.1"
           value={temperature}
           onChange={(e) =>
           setTemperature(Number(e.target.value))
          }
          className="w-full"
          />
          </div>

          <div className="mt-6">
  <h2 className="font-semibold mb-2">Saved Prompts</h2>

  <div className="space-y-2">
    {savedPrompts.map((p) => (
      <div
        key={p.id}
        className="p-3 border rounded-lg cursor-pointer bg-white"
        onClick={() => {
          setSystemPrompt(p.systemPrompt)
          setUserPrompt(p.userPrompt)
          setTemperature(p.temperature)
        }}
      >
        <div className="text-sm font-bold">
          Prompt #{p.id}
        </div>

        <div className="text-xs text-gray-500">
          Temp: {p.temperature}
        </div>
      </div>
    ))}
  </div>
</div>

          <button
            onClick={generateResponse}
            className="mt-4 bg-black text-white px-4 py-2 rounded-lg"
          >
            Generate
          </button>

          <button
            onClick={savePrompt}
            className="mt-2 bg-gray-700 text-white px-4 py-2 rounded-lg"
          >
           Save Prompt
          </button>

        </div>

        {/* RIGHT */}
        <div className="grid gap-4">
  {outputs.length === 0 ? (
    <div className="border p-3 rounded-lg">
      Click Generate to compare prompts
    </div>
  ) : (
    outputs.map((item, index) => (
      <div
        key={index}
        className="border p-4 rounded-lg bg-gray-50"
      >
        {item}
      </div>
    ))
  )}
</div>

      </div>
    </main>
  )
}