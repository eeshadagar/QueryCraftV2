import { useEffect, useState } from "react"

import API from "../services/api"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts"

function Analytics() {

  const [metrics, setMetrics] = useState([])

  useEffect(() => {

    fetchMetrics()

  }, [])

  const fetchMetrics = async () => {

    const response = await API.get("/metrics")

    setMetrics(response.data)
  }

  // SUCCESS RATE

  const successCount = metrics.filter(
    m => m.success
  ).length

  const failedCount = metrics.filter(
    m => !m.success
  ).length

  // CORRECTION RATE

  const correctedCount = metrics.filter(
    m => m.corrected
  ).length

  // AVG LATENCY

  const avgLatency =
    metrics.reduce(
      (acc, curr) => acc + curr.latency,
      0
    ) / (metrics.length || 1)

  // CHART DATA

  const successData = [
    {
      name: "Success",
      value: successCount
    },
    {
      name: "Failed",
      value: failedCount
    }
  ]

  const latencyData = metrics.map(
    (m, index) => ({
      query: `Q${index + 1}`,
      latency: m.latency
    })
  )

  return (

    <div className="
      min-h-screen
      bg-black
      text-white
      p-8
    ">

      <h1 className="
        text-5xl
        font-black
        mb-10
      ">

        Research Analytics Dashboard

      </h1>

      {/* METRIC CARDS */}

      <div className="
        grid
        grid-cols-4
        gap-6
        mb-10
      ">

        <div className="
          bg-zinc-950
          border
          border-zinc-800
          rounded-3xl
          p-6
        ">

          <h2 className="text-zinc-500">
            Total Queries
          </h2>

          <div className="
            text-5xl
            font-black
            mt-4
          ">

            {metrics.length}

          </div>

        </div>

        <div className="
          bg-zinc-950
          border
          border-zinc-800
          rounded-3xl
          p-6
        ">

          <h2 className="text-zinc-500">
            Success Rate
          </h2>

          <div className="
            text-5xl
            font-black
            mt-4
            text-cyan-400
          ">

            {
              metrics.length
                ? (
                    successCount /
                    metrics.length *
                    100
                  ).toFixed(1)
                : 0
            }%

          </div>

        </div>

        <div className="
          bg-zinc-950
          border
          border-zinc-800
          rounded-3xl
          p-6
        ">

          <h2 className="text-zinc-500">
            Auto Corrections
          </h2>

          <div className="
            text-5xl
            font-black
            mt-4
            text-green-400
          ">

            {correctedCount}

          </div>

        </div>

        <div className="
          bg-zinc-950
          border
          border-zinc-800
          rounded-3xl
          p-6
        ">

          <h2 className="text-zinc-500">
            Avg Latency
          </h2>

          <div className="
            text-5xl
            font-black
            mt-4
            text-purple-400
          ">

            {avgLatency.toFixed(2)}s

          </div>

        </div>

      </div>

      {/* CHARTS */}

      <div className="
        grid
        grid-cols-2
        gap-8
      ">

        {/* LATENCY CHART */}

        <div className="
          bg-zinc-950
          border
          border-zinc-800
          rounded-3xl
          p-6
          h-[400px]
        ">

          <h2 className="
            text-2xl
            font-bold
            mb-6
          ">

            Query Latency

          </h2>

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <BarChart data={latencyData}>

              <XAxis dataKey="query" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="latency"
                fill="#06b6d4"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

        {/* SUCCESS PIE */}

        <div className="
          bg-zinc-950
          border
          border-zinc-800
          rounded-3xl
          p-6
          h-[400px]
        ">

          <h2 className="
            text-2xl
            font-bold
            mb-6
          ">

            Query Outcomes

          </h2>

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <PieChart>

              <Pie
                data={successData}
                dataKey="value"
                outerRadius={120}
              >

                <Cell fill="#06b6d4" />

                <Cell fill="#ef4444" />

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  )
}

export default Analytics