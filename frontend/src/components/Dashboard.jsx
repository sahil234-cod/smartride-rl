import { useState, useEffect } from "react"

import CitySimulation from "./CitySimulation"
import AIControlPanel from "./AIControlPanel"
import CommandFeed from "./CommandFeed"
import TacticalHUD from "./TacticalHUD"

function Dashboard() {

  const [simulationStarted, setSimulationStarted] =
    useState(false)

  const [aiTraining, setAiTraining] =
    useState(false)

  const [optimized, setOptimized] =
    useState(false)

  const [resetTrigger, setResetTrigger] =
    useState(false)

  const [speedMode, setSpeedMode] =
    useState("NORMAL")

  const [zoomLevel, setZoomLevel] =
    useState(1)

  const [systemTime, setSystemTime] =
    useState("")

  const [commandLogs, setCommandLogs] =
    useState([])

  const [trainingProgress, setTrainingProgress] =
    useState(0)

  const [trainingStatus, setTrainingStatus] =
    useState("Idle")

  // LIVE CLOCK
  useEffect(() => {

    const interval = setInterval(() => {

      const now = new Date()

      setSystemTime(
        now.toLocaleTimeString()
      )

    }, 1000)

    return () => clearInterval(interval)

  }, [])

  // AI LIVE COMMAND FEED
  useEffect(() => {

    const interval = setInterval(() => {

      const logs = [

        "🚖 Taxi #1 picked passenger",
        "⚡ Taxi #2 entering recharge station",
        "🚦 Heavy congestion detected",
        "🌧 Storm slowing traffic system",
        "🧠 Neural AI recalculating routes",
        "🚨 Emergency corridor activated",
        "📡 Traffic prediction updated",
        "⚠ Passenger frustration increasing",
        "🛣 Route optimization deployed",
        "🔋 Taxi fuel critically low",
        "🚖 Taxi rerouted successfully",
        "🌆 Rush hour density increasing",
        "🛰 AI monitoring hotspot sector",
        "⚡ Charging station occupied",
        "📈 Efficiency increased by 4%"
      ]

      const randomLog =

        logs[
          Math.floor(
            Math.random() * logs.length
          )
        ]

      setCommandLogs((prev) => [

        randomLog,

        ...prev.slice(0, 14)

      ])

    }, 2500)

    return () => clearInterval(interval)

  }, [])

  // START
  const startSimulation = () => {

    setSimulationStarted(true)

    addCommand(
      "▶ Simulation initialized"
    )
  }

  // TRAIN AI
  const trainAI = () => {

    setAiTraining(true)

    setTrainingProgress(0)

    setTrainingStatus(
      "Initializing Neural Network..."
    )

    addCommand(
      "🧠 AI training started"
    )

    let progress = 0

    const trainingInterval = setInterval(() => {

      progress += 5

      setTrainingProgress(progress)

      if (progress < 25) {

        setTrainingStatus(
          "Collecting Traffic Data..."
        )
      }

      else if (progress < 50) {

        setTrainingStatus(
          "Training Reinforcement Model..."
        )
      }

      else if (progress < 75) {

        setTrainingStatus(
          "Optimizing Route Decisions..."
        )
      }

      else if (progress < 100) {

        setTrainingStatus(
          "Deploying Smart AI Agents..."
        )
      }

      else {

        setTrainingStatus(
          "AI Training Complete"
        )

        addCommand(
          "✅ AI training complete"
        )

        clearInterval(trainingInterval)

        setTimeout(() => {

          setAiTraining(false)

        }, 1500)
      }

    }, 180)
  }

  // OPTIMIZE
  const optimizeRoutes = () => {

    setOptimized(true)

    addCommand(
      "⚡ Smart route optimization deployed"
    )
  }

  // RESET
  const resetEnvironment = () => {

    setResetTrigger(prev => !prev)

    setSimulationStarted(false)

    setOptimized(false)

    addCommand(
      "🔄 Environment reset complete"
    )
  }

  // ADD LOG
  const addCommand = (message) => {

    setCommandLogs((prev) => [

      message,

      ...prev.slice(0, 14)

    ])
  }

  const stats = [

    {
      title: "AI Status",
      value: "ONLINE",
      color: "text-green-400"
    },

    {
      title: "Traffic Grid",
      value: "ACTIVE",
      color: "text-cyan-400"
    },

    {
      title: "Neural Sync",
      value: "98%",
      color: "text-purple-400"
    },

    {
      title: "Prediction Accuracy",
      value: "94%",
      color: "text-yellow-400"
    }
  ]

  return (

    <div className="
      relative
      space-y-8
      overflow-hidden
    ">

      {/* BACKGROUND */}
      <div className="
        fixed
        inset-0
        -z-10
        bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.15),transparent_30%)]
      " />

      {/* TOP BAR */}
      <div className="
        flex
        flex-col
        lg:flex-row
        justify-between
        items-center
        gap-6
      ">

        <div>

          <h1 className="
            text-6xl
            font-black
            bg-gradient-to-r
            from-cyan-400
            via-blue-400
            to-purple-500
            text-transparent
            bg-clip-text
          ">
            SmartRide RL
          </h1>

          <p className="
            text-gray-400
            mt-2
            text-lg
          ">
            Autonomous Smart City Intelligence
          </p>

        </div>

        <div className="
          flex
          gap-4
          flex-wrap
          justify-center
        ">

          <div className="
            bg-black/40
            border
            border-cyan-500/20
            px-5
            py-3
            rounded-2xl
          ">

            <div className="text-gray-400 text-xs">
              SYSTEM TIME
            </div>

            <div className="
              text-cyan-400
              font-bold
              text-lg
            ">
              {systemTime}
            </div>

          </div>

          <div className="
            bg-green-500/10
            border
            border-green-500/30
            px-5
            py-3
            rounded-2xl
          ">

            <div className="
              text-green-400
              font-bold
              animate-pulse
            ">
              ● AI ONLINE
            </div>

          </div>

        </div>

      </div>

      {/* STATS */}
      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-4
        gap-5
      ">

        {stats.map((item, index) => (

          <div
            key={index}
            className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-6
              backdrop-blur-xl
            "
          >

            <p className="
              text-gray-400
              text-sm
            ">
              {item.title}
            </p>

            <h2 className={`
              text-4xl
              font-black
              mt-3
              ${item.color}
            `}>
              {item.value}
            </h2>

          </div>

        ))}

      </div>

      {/* MAIN GRID */}
      <div className="
        grid
        grid-cols-1
        xl:grid-cols-4
        gap-6
      ">

        {/* CITY */}
        <div className="
          xl:col-span-3
          bg-white/5
          border
          border-white/10
          rounded-[32px]
          p-8
          backdrop-blur-xl
        ">

          {/* HEADER */}
          <div className="
            flex
            justify-between
            items-center
            flex-wrap
            gap-4
            mb-8
          ">

            <div>

              <h2 className="
                text-3xl
                font-black
              ">
                Smart City Simulation
              </h2>

              <p className="
                text-gray-400
              ">
                Real-time AI traffic management
              </p>

            </div>

            {/* SPEED */}
            <div className="
              flex
              gap-3
            ">

              {["SLOW", "NORMAL", "FAST"].map((mode) => (

                <button
                  key={mode}
                  onClick={() => setSpeedMode(mode)}
                  className={`
                    px-4
                    py-2
                    rounded-xl
                    border

                    ${
                      speedMode === mode

                        ? "bg-cyan-500/30 border-cyan-400"

                        : "bg-black/30 border-white/10"
                    }
                  `}
                >
                  {mode}
                </button>

              ))}

            </div>

          </div>

          {/* CITY */}
          <div
            style={{
              transform: `scale(${zoomLevel})`,
              transition: "0.3s"
            }}
          >

            <CitySimulation
              simulationStarted={simulationStarted}
              optimized={optimized}
              resetTrigger={resetTrigger}
              speedMode={speedMode}
            />

          </div>

          {/* CONTROLS */}
          <div className="
            mt-10
            grid
            grid-cols-2
            lg:grid-cols-4
            gap-5
          ">

            <button
              onClick={startSimulation}
              className="
                py-4
                rounded-2xl
                font-bold
                bg-cyan-500/20
                border
                border-cyan-400
              "
            >
              ▶ START
            </button>

            <button
              onClick={trainAI}
              className="
                py-4
                rounded-2xl
                font-bold
                bg-pink-500/20
                border
                border-pink-400
              "
            >
              🧠 TRAIN AI
            </button>

            <button
              onClick={optimizeRoutes}
              className="
                py-4
                rounded-2xl
                font-bold
                bg-green-500/20
                border
                border-green-400
              "
            >
              ⚡ OPTIMIZE
            </button>

            <button
              onClick={resetEnvironment}
              className="
                py-4
                rounded-2xl
                font-bold
                bg-red-500/20
                border
                border-red-400
              "
            >
              🔄 RESET
            </button>

          </div>

          {/* ZOOM */}
          <div className="
            mt-6
            flex
            gap-4
            justify-center
          ">

            <button
              onClick={() =>
                setZoomLevel(prev =>
                  Math.max(0.8, prev - 0.1)
                )
              }
              className="
                px-5
                py-2
                rounded-xl
                bg-black/30
                border
                border-white/10
              "
            >
              ➖ Zoom Out
            </button>

            <button
              onClick={() =>
                setZoomLevel(prev =>
                  Math.min(1.5, prev + 0.1)
                )
              }
              className="
                px-5
                py-2
                rounded-xl
                bg-black/30
                border
                border-white/10
              "
            >
              ➕ Zoom In
            </button>

          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-6">

          <AIControlPanel
            taxis={[1,2,3]}
            passengers={[1,2]}
            reward={120}
          />

          <CommandFeed logs={commandLogs} />

        </div>

      </div>

      {/* TRAINING OVERLAY */}
      {
        aiTraining && (

          <div className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/80
            backdrop-blur-md
          ">

            <div className="
              w-[520px]
              bg-[#0f172a]
              border
              border-cyan-500/30
              rounded-3xl
              p-8
            ">

              <h2 className="
                text-4xl
                font-black
                text-cyan-400
                text-center
                mb-6
              ">
                AI TRAINING
              </h2>

              <div className="
                text-center
                text-lg
                text-white
                mb-6
              ">
                {trainingStatus}
              </div>

              <div className="
                w-full
                h-5
                bg-[#020617]
                rounded-full
                overflow-hidden
              ">

                <div
                  className="
                    h-full
                    bg-gradient-to-r
                    from-cyan-400
                    via-purple-500
                    to-pink-500
                    transition-all
                  "
                  style={{
                    width: `${trainingProgress}%`
                  }}
                />

              </div>

              <div className="
                text-center
                mt-4
                text-cyan-300
                text-2xl
                font-bold
              ">
                {trainingProgress}%
              </div>

            </div>

          </div>
        )
      }

    </div>
  )
}

export default Dashboard