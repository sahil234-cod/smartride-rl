import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts"

function AnalyticsChart() {

  const data = [
    { step: 1, reward: 10 },
    { step: 2, reward: 20 },
    { step: 3, reward: 15 },
    { step: 4, reward: 35 },
    { step: 5, reward: 40 },
    { step: 6, reward: 52 },
    { step: 7, reward: 65 },
  ]

  return (

    <div className="bg-[#131a2e] border border-gray-800 rounded-2xl p-6">

      <div className="flex items-center justify-between mb-6">

        <h2 className="text-2xl font-bold">
          AI Analytics
        </h2>

        <div className="text-green-400 text-sm">
          LIVE LEARNING
        </div>

      </div>

      <div className="h-[300px]">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={data}>

            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

            <XAxis dataKey="step" stroke="#94a3b8" />

            <YAxis stroke="#94a3b8" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="reward"
              stroke="#06b6d4"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  )
}

export default AnalyticsChart