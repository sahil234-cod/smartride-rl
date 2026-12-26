import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts"

import { useEffect, useState } from "react"

import axios from "axios"

function AIControlPanel({
  taxis,
  passengers,
  reward
}) {

  // REAL BACKEND DATA
  const [analyticsData, setAnalyticsData] =
    useState([])

  const [learningProgress,
    setLearningProgress] =
    useState(0)

  const [efficiency,
    setEfficiency] =
    useState(0)

  const [epsilon,
    setEpsilon] =
    useState(0)

  const [episodes,
    setEpisodes] =
    useState(0)

  const [avgReward,
    setAvgReward] =
    useState(0)

  const [maxReward,
    setMaxReward] =
    useState(0)

  const [loss,
    setLoss] =
    useState(0)

  // FETCH REAL ANALYTICS
  useEffect(() => {

    const fetchAnalytics = async () => {

      try {

        const response =
          await axios.get(
            "http://127.0.0.1:8000/analytics"
          )

        const data = response.data

        // REWARD GRAPH
        const formattedGraph =

          data.reward_history.map(
            (item, index) => ({

              step: index + 1,

              reward: item
            })
          )

        setAnalyticsData(formattedGraph)

        // REAL METRICS
        setLearningProgress(
          data.learning_progress
        )

        setEfficiency(
          data.efficiency
        )

        setEpsilon(
          data.epsilon
        )

        setEpisodes(
          data.episodes
        )

        setAvgReward(
          data.average_reward
        )

        setMaxReward(
          data.max_reward
        )

        // LAST LOSS VALUE
        const latestLoss =

          data.loss_history[
            data.loss_history.length - 1
          ]

        setLoss(latestLoss)

      } catch (error) {

        console.error(
          "Analytics Fetch Error:",
          error
        )
      }
    }

    // INITIAL LOAD
    fetchAnalytics()

    // LIVE POLLING
    const interval =
      setInterval(fetchAnalytics, 2000)

    return () =>
      clearInterval(interval)

  }, [])

  return (

    <div className="
      flex
      flex-col
      justify-between
      h-full
      bg-[#111827]/90
      backdrop-blur-xl
      p-6
      rounded-3xl
      border
      border-cyan-500/20
      shadow-2xl
      shadow-cyan-500/10
    ">

      {/* HEADER */}
      <div>

        <div className="
          flex
          items-center
          justify-between
          mb-8
        ">

          <h2 className="
            text-3xl
            font-black
            text-cyan-400
          ">
            🤖 AI Dispatch
          </h2>

          <div className="
            px-3
            py-1
            rounded-full
            bg-green-500/10
            border
            border-green-500/30
            text-green-400
            text-xs
            animate-pulse
          ">
            LIVE RL
          </div>

        </div>

        {/* STATS */}
        <div className="space-y-4">

          {/* STATUS */}
          <div className="
            bg-[#0f172a]/80
            p-4
            rounded-2xl
            border
            border-cyan-500/10
          ">

            <p className="text-gray-400 text-sm">
              System Status
            </p>

            <h3 className="
              text-green-400
              text-xl
              font-black
              mt-1
            ">
              ACTIVE
            </h3>

          </div>

          {/* TAXIS */}
          <div className="
            bg-[#0f172a]/80
            p-4
            rounded-2xl
            border
            border-cyan-500/10
          ">

            <p className="text-gray-400 text-sm">
              Active Taxis
            </p>

            <h3 className="
              text-cyan-400
              text-2xl
              font-black
              mt-1
            ">
              {taxis.length}
            </h3>

          </div>

          {/* PASSENGERS */}
          <div className="
            bg-[#0f172a]/80
            p-4
            rounded-2xl
            border
            border-cyan-500/10
          ">

            <p className="text-gray-400 text-sm">
              Waiting Passengers
            </p>

            <h3 className="
              text-pink-400
              text-2xl
              font-black
              mt-1
            ">
              {passengers.length}
            </h3>

          </div>

          {/* REWARD */}
          <div className="
            bg-[#0f172a]/80
            p-4
            rounded-2xl
            border
            border-cyan-500/10
          ">

            <p className="text-gray-400 text-sm">
              Live Reward
            </p>

            <h3 className="
              text-yellow-400
              text-2xl
              font-black
              mt-1
            ">
              {reward}
            </h3>

          </div>

          {/* AI EFFICIENCY */}
          <div className="
            bg-[#0f172a]/80
            p-4
            rounded-2xl
            border
            border-cyan-500/10
          ">

            <div className="
              flex
              items-center
              justify-between
              mb-2
            ">

              <p className="text-gray-400 text-sm">
                AI Efficiency
              </p>

              <span className="
                text-cyan-400
                font-bold
              ">
                {efficiency}%
              </span>

            </div>

            <div className="
              w-full
              h-3
              bg-[#1e293b]
              rounded-full
              overflow-hidden
            ">

              <div
                className="
                  h-full
                  bg-cyan-400
                  rounded-full
                  transition-all
                  duration-500
                "
                style={{
                  width: `${efficiency}%`
                }}
              />

            </div>

          </div>

          {/* LEARNING */}
          <div className="
            bg-[#0f172a]/80
            p-4
            rounded-2xl
            border
            border-cyan-500/10
          ">

            <div className="
              flex
              items-center
              justify-between
              mb-2
            ">

              <p className="text-gray-400 text-sm">
                AI Learning
              </p>

              <span className="
                text-green-400
                font-bold
              ">
                {learningProgress}%
              </span>

            </div>

            <div className="
              w-full
              h-3
              bg-[#1e293b]
              rounded-full
              overflow-hidden
            ">

              <div
                className="
                  h-full
                  bg-green-400
                  rounded-full
                  transition-all
                  duration-500
                "
                style={{
                  width:
                    `${learningProgress}%`
                }}
              />

            </div>

          </div>

          {/* RL STATS */}
          <div className="
            grid
            grid-cols-2
            gap-3
          ">

            <div className="
              bg-[#0f172a]/80
              p-4
              rounded-2xl
              border
              border-purple-500/10
            ">

              <p className="
                text-gray-400
                text-xs
              ">
                Episodes
              </p>

              <h3 className="
                text-purple-400
                text-xl
                font-black
                mt-1
              ">
                {episodes}
              </h3>

            </div>

            <div className="
              bg-[#0f172a]/80
              p-4
              rounded-2xl
              border
              border-red-500/10
            ">

              <p className="
                text-gray-400
                text-xs
              ">
                Epsilon
              </p>

              <h3 className="
                text-red-400
                text-xl
                font-black
                mt-1
              ">
                {epsilon}
              </h3>

            </div>

            <div className="
              bg-[#0f172a]/80
              p-4
              rounded-2xl
              border
              border-yellow-500/10
            ">

              <p className="
                text-gray-400
                text-xs
              ">
                Avg Reward
              </p>

              <h3 className="
                text-yellow-400
                text-xl
                font-black
                mt-1
              ">
                {avgReward}
              </h3>

            </div>

            <div className="
              bg-[#0f172a]/80
              p-4
              rounded-2xl
              border
              border-pink-500/10
            ">

              <p className="
                text-gray-400
                text-xs
              ">
                Loss
              </p>

              <h3 className="
                text-pink-400
                text-xl
                font-black
                mt-1
              ">
                {loss}
              </h3>

            </div>

          </div>

        </div>

      </div>

      {/* LIVE ANALYTICS */}
      <div className="
        mt-8
        h-[320px]
        bg-[#0f172a]/70
        rounded-3xl
        border
        border-cyan-500/10
        p-4
      ">

        <div className="
          flex
          items-center
          justify-between
          mb-4
        ">

          <h3 className="
            text-xl
            font-black
            text-white
          ">
            RL Reward Analytics
          </h3>

          <span className="
            text-green-400
            text-xs
            animate-pulse
          ">
            BACKEND LIVE
          </span>

        </div>

        <ResponsiveContainer
          width="100%"
          height="90%"
        >

          <LineChart data={analyticsData}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#1e293b"
            />

            <XAxis
              dataKey="step"
              stroke="#94a3b8"
            />

            <YAxis
              stroke="#94a3b8"
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="reward"
              stroke="#06b6d4"
              strokeWidth={4}
              dot={false}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  )
}

export default AIControlPanel