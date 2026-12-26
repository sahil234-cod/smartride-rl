import { useEffect, useState } from "react"
import axios from "axios"

function CitySimulation({
  simulationStarted,
  optimized,
  resetTrigger
}) {

  const gridSize = 10

  // TAXIS
  const [taxis, setTaxis] = useState([12, 45, 78])

  // TAXI FUEL
  const [fuelLevels, setFuelLevels] = useState([
    100,
    100,
    100
  ])

  // PASSENGERS
  const [passengers, setPassengers] = useState([
    { position: 22, wait: 0 },
    { position: 51, wait: 0 },
    { position: 84, wait: 0 }
  ])

  // TRAILS
  const [trails, setTrails] = useState([])

  // REWARD
  const [reward, setReward] = useState(0)

  // WEATHER
  const [weather, setWeather] =
    useState("Sunny")

  // RUSH HOUR
  const [rushHour, setRushHour] =
    useState(false)

  // EMERGENCY MODE
  const [emergencyMode, setEmergencyMode] =
    useState(false)

  // CHARGING STATIONS
  const chargingStations = [
    9,
    90
  ]

  // HOTSPOTS
  const hotspots = [
    33, 34, 35,
    43, 44, 45
  ]

  // TRAFFIC ZONES
  let trafficZones = [
    14, 15, 16,
    24, 25, 26,
    74, 75, 76
  ]

  // RUSH HOUR TRAFFIC
  if (rushHour) {

    trafficZones = [
      ...trafficZones,
      34, 35, 36,
      44, 45, 46
    ]
  }

  // BLOCKED ROADS
  const blockedRoads = [
    57, 58,
    67, 68
  ]

  // RESET
  useEffect(() => {

    setTaxis([12, 45, 78])

    setFuelLevels([
      100,
      100,
      100
    ])

    setPassengers([
      { position: 22, wait: 0 },
      { position: 51, wait: 0 },
      { position: 84, wait: 0 }
    ])

    setReward(0)

    setTrails([])

  }, [resetTrigger])

  // WEATHER SYSTEM
  useEffect(() => {

    const interval = setInterval(() => {

      const weatherTypes = [
        "Sunny",
        "Rain",
        "Storm"
      ]

      const randomWeather =
        weatherTypes[
        Math.floor(
          Math.random() * weatherTypes.length
        )
        ]

      setWeather(randomWeather)

      setRushHour(
        Math.random() > 0.6
      )

      setEmergencyMode(
        Math.random() > 0.85
      )

    }, 12000)

    return () => clearInterval(interval)

  }, [])

  // REMOVE OLD TRAILS
  useEffect(() => {

    const timeout = setTimeout(() => {

      setTrails((prev) =>
        prev.slice(-30)
      )

    }, 500)

    return () => clearTimeout(timeout)

  }, [trails])

  // AI BACKEND
  const getAIAction = async (x, y) => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        { x, y }
      )

      return response.data.action

    } catch (error) {

      return Math.floor(Math.random() * 4)
    }
  }

  // FIND NEAREST PASSENGER
  const findNearestPassenger = (
    taxiPos,
    passengers
  ) => {

    let nearest = passengers[0]

    let minDistance = Infinity

    passengers.forEach((passenger) => {

      const distance =

        Math.abs(
          Math.floor(taxiPos / 10)
          -
          Math.floor(passenger.position / 10)
        )

        +

        Math.abs(
          (taxiPos % 10)
          -
          (passenger.position % 10)
        )

      if (distance < minDistance) {

        minDistance = distance

        nearest = passenger
      }

    })

    return nearest
  }

  // ADVANCED AI ROUTING
  const getSmartMove = (
    taxi,
    target,
    occupiedPositions,
    blockedRoads,
    trafficZones,
    optimized,
    emergencyMode
  ) => {

    const taxiX = Math.floor(taxi / 10)
    const taxiY = taxi % 10

    const targetX =
      Math.floor(target.position / 10)

    const targetY =
      target.position % 10

    const possibleMoves = []

    // PRIORITY MOVES
    if (taxiX < targetX)
      possibleMoves.push(taxi + 10)

    if (taxiX > targetX)
      possibleMoves.push(taxi - 10)

    if (taxiY < targetY)
      possibleMoves.push(taxi + 1)

    if (taxiY > targetY)
      possibleMoves.push(taxi - 1)

    // ALTERNATIVE MOVES
    possibleMoves.push(
      taxi + 1,
      taxi - 1,
      taxi + 10,
      taxi - 10
    )

    const validMoves =
      possibleMoves.filter((move) => {

        if (move < 0 || move >= 100)
          return false

        if (
          blockedRoads.includes(move)
        )
          return false

        if (
          occupiedPositions.includes(move)
        )
          return false

        // TRAFFIC AVOIDANCE
        if (
          trafficZones.includes(move)
          &&
          !optimized
          &&
          Math.random() > 0.3
        )
          return false

        return true
      })

    // EMERGENCY MODE
    if (
      emergencyMode
      &&
      validMoves.length > 0
    ) {

      return validMoves[
        Math.floor(
          Math.random() *
          validMoves.length
        )
      ]
    }

    // BEST MOVE
    if (validMoves.length > 0) {

      validMoves.sort((a, b) => {

        const distA =

          Math.abs(
            Math.floor(a / 10)
            - targetX
          )

          +

          Math.abs(
            (a % 10)
            - targetY
          )

        const distB =

          Math.abs(
            Math.floor(b / 10)
            - targetX
          )

          +

          Math.abs(
            (b % 10)
            - targetY
          )

        return distA - distB
      })

      return validMoves[0]
    }

    return taxi
  }

  // MAIN AI LOOP
  useEffect(() => {

    if (!simulationStarted) return

    const interval = setInterval(async () => {

      let updatedPassengers = [...passengers]

      let updatedFuel = [...fuelLevels]

      let rewardIncrease = 0

      const occupiedPositions = []

      const updatedTaxis = await Promise.all(

        taxis.map(async (taxi, index) => {

          const taxiX =
            Math.floor(taxi / 10)

          const taxiY =
            taxi % 10

          await getAIAction(
            taxiX,
            taxiY
          )

          let target

          // LOW FUEL ROUTING
          if (updatedFuel[index] < 20) {

            target = {
              position:
                chargingStations[0]
            }

          } else {

            target =
              findNearestPassenger(
                taxi,
                updatedPassengers
              )
          }

          // SMART AI MOVE
          let newPos = getSmartMove(
            taxi,
            target,
            occupiedPositions,
            blockedRoads,
            trafficZones,
            optimized,
            emergencyMode
          )

          occupiedPositions.push(newPos)

          // STORM SLOWDOWN
          if (
            trafficZones.includes(newPos)
            &&
            weather === "Storm"
          ) {

            return taxi
          }

          // FUEL CONSUMPTION
          updatedFuel[index] -= 1

          // RECHARGE
          if (
            chargingStations.includes(newPos)
          ) {

            updatedFuel[index] = 100
          }

          // PICKUP PASSENGER
          const pickedPassenger =
            updatedPassengers.find(
              (p) =>
                p.position === newPos
            )

          if (pickedPassenger) {

            updatedPassengers =
              updatedPassengers.filter(
                (p) =>
                  p.position !== newPos
              )

            rewardIncrease += 10
          }

          return newPos
        })
      )

      // PASSENGER WAIT TIMER
      updatedPassengers =
        updatedPassengers.map((p) => ({
          ...p,
          wait: p.wait + 1
        }))

      // REMOVE FRUSTRATED PASSENGERS
      updatedPassengers =
        updatedPassengers.filter(
          (p) => p.wait < 25
        )

      // DYNAMIC SPAWN
      if (
        updatedPassengers.length < 3
      ) {

        const spawnPool = rushHour
          ? hotspots
          : Array.from(
              { length: 100 },
              (_, i) => i
            )

        updatedPassengers.push({

          position:
            spawnPool[
              Math.floor(
                Math.random() *
                spawnPool.length
              )
            ],

          wait: 0
        })
      }

      // SAVE TRAILS
      setTrails((prev) => [
        ...prev,
        ...updatedTaxis
      ])

      // UPDATE STATES
      setTaxis(updatedTaxis)

      setPassengers(updatedPassengers)

      setFuelLevels(updatedFuel)

      if (rewardIncrease > 0) {

        setReward((prev) =>
          prev + rewardIncrease
        )
      }

    },

      weather === "Storm"
        ? 1000
        : optimized
          ? 250
          : 700

    )

    return () => clearInterval(interval)

  }, [
    taxis,
    passengers,
    simulationStarted,
    optimized,
    weather,
    emergencyMode,
    rushHour
  ])

  return (

    <div className="
      flex
      flex-col
      items-center
    ">

      {/* TOP METRICS */}
      <div className="
        flex
        gap-4
        flex-wrap
        justify-center
        mb-6
      ">

        <div className="
          bg-cyan-500/10
          px-4
          py-2
          rounded-2xl
          border
          border-cyan-400/30
        ">
          🚖 Taxis: {taxis.length}
        </div>

        <div className="
          bg-pink-500/10
          px-4
          py-2
          rounded-2xl
          border
          border-pink-400/30
        ">
          🧍 Passengers: {passengers.length}
        </div>

        <div className="
          bg-yellow-500/10
          px-4
          py-2
          rounded-2xl
          border
          border-yellow-400/30
        ">
          ⭐ Reward: {reward}
        </div>

        <div className="
          bg-blue-500/10
          px-4
          py-2
          rounded-2xl
          border
          border-blue-400/30
        ">
          🌦️ {weather}
        </div>

      </div>

      {/* CITY STATUS */}
      <div className="
        flex
        gap-4
        mb-5
      ">

        {
          rushHour &&
          (
            <div className="
              text-orange-400
              animate-pulse
              font-bold
            ">
              🚦 RUSH HOUR
            </div>
          )
        }

        {
          emergencyMode &&
          (
            <div className="
              text-red-400
              animate-pulse
              font-bold
            ">
              🚨 EMERGENCY MODE
            </div>
          )
        }

      </div>

      {/* GRID */}
      <div className="
        grid
        grid-cols-10
        gap-1
        p-4
        rounded-3xl
        bg-[#020617]/70
        border
        border-cyan-500/20
      ">

        {Array.from({
          length: gridSize * gridSize
        }).map((_, index) => {

          const isTaxi =
            taxis.includes(index)

          const passenger =
            passengers.find(
              (p) =>
                p.position === index
            )

          const isPassenger =
            !!passenger

          const isTraffic =
            trafficZones.includes(index)

          const isBlocked =
            blockedRoads.includes(index)

          const isTrail =
            trails.includes(index)

          const isCharging =
            chargingStations.includes(index)

          const isHotspot =
            hotspots.includes(index)

          return (

            <div
              key={index}
              className={`
                w-10
                h-10
                rounded-lg
                flex
                items-center
                justify-center
                text-[10px]
                border
                relative
                transition-all
                duration-300

                ${isTaxi

                  ? "bg-cyan-400 shadow-[0_0_25px_#22d3ee] scale-110"

                  : isPassenger

                  ? passenger.wait > 15
                    ? "bg-red-500 animate-pulse"
                    : "bg-pink-500"

                  : isCharging

                  ? "bg-green-500/30 border-green-400"

                  : isBlocked

                  ? "bg-red-900"

                  : isTraffic

                  ? "bg-yellow-500/20"

                  : isHotspot

                  ? "bg-purple-500/20"

                  : isTrail

                  ? "bg-cyan-500/10"

                  : "bg-[#020617]"
                }
              `}
            >

              {
                isTaxi
                  ? "🚖"

                  : isPassenger
                    ? "🧍"

                    : isCharging
                      ? "⚡"

                      : isBlocked
                        ? "⛔"

                        : isTraffic
                          ? "🚦"

                          : ""
              }

            </div>
          )
        })}

      </div>

      {/* FUEL BARS */}
      <div className="
        mt-6
        w-full
        max-w-[450px]
        space-y-3
      ">

        {
          fuelLevels.map(
            (fuel, index) => (

              <div key={index}>

                <div className="
                  flex
                  justify-between
                  text-sm
                  mb-1
                ">

                  <span>
                    Taxi {index + 1}
                  </span>

                  <span>
                    {fuel}%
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
                    className={`
                      h-full
                      transition-all
                      duration-500

                      ${
                        fuel > 50
                          ? "bg-green-400"

                          : fuel > 20
                            ? "bg-yellow-400"

                            : "bg-red-500"
                      }
                    `}
                    style={{
                      width: `${fuel}%`
                    }}
                  />

                </div>

              </div>
            )
          )
        }

      </div>

    </div>
  )
}

export default CitySimulation