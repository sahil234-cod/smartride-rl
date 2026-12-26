function TacticalHUD({

  taxis,
  passengers,
  weather,
  rushHour,
  emergencyMode,
  fuelLevels

}) {

  const avgFuel = Math.floor(

    fuelLevels.reduce(
      (a, b) => a + b,
      0
    ) / fuelLevels.length
  )

  return (

    <div className="
      space-y-6
    ">

      {/* RADAR */}
      <div className="
        relative
        h-[260px]
        rounded-3xl
        overflow-hidden
        border
        border-cyan-500/20
        bg-[#07111f]/80
        backdrop-blur-xl
      ">

        {/* SCAN */}
        <div className="
          absolute
          inset-0
          flex
          items-center
          justify-center
        ">

          <div className="
            w-[220px]
            h-[220px]
            rounded-full
            border
            border-cyan-500/20
            relative
          ">

            {/* INNER CIRCLES */}
            <div className="
              absolute
              inset-6
              rounded-full
              border
              border-cyan-500/20
            " />

            <div className="
              absolute
              inset-12
              rounded-full
              border
              border-cyan-500/20
            " />

            {/* RADAR LINE */}
            <div className="
              absolute
              left-1/2
              top-1/2
              w-[2px]
              h-[110px]
              bg-cyan-400
              origin-bottom
              animate-spin
            " />

            {/* TAXI DOTS */}
            {
              taxis.map((_, index) => (

                <div
                  key={index}
                  className="
                    absolute
                    w-3
                    h-3
                    rounded-full
                    bg-cyan-400
                    shadow-[0_0_15px_#22d3ee]
                  "
                  style={{
                    top: `${20 + index * 25}%`,
                    left: `${30 + index * 18}%`
                  }}
                />

              ))
            }

            {/* PASSENGER DOTS */}
            {
              passengers.map((_, index) => (

                <div
                  key={index}
                  className="
                    absolute
                    w-3
                    h-3
                    rounded-full
                    bg-pink-500
                    shadow-[0_0_15px_#ec4899]
                  "
                  style={{
                    top: `${60 - index * 10}%`,
                    left: `${60 - index * 15}%`
                  }}
                />

              ))
            }

          </div>

        </div>

        {/* TITLE */}
        <div className="
          absolute
          top-4
          left-4
          text-cyan-400
          font-bold
          tracking-wider
        ">
          AI RADAR
        </div>

      </div>

      {/* SYSTEM HEALTH */}
      <div className="
        bg-white/5
        border
        border-white/10
        rounded-3xl
        p-5
        backdrop-blur-xl
      ">

        <h3 className="
          text-xl
          font-black
          text-cyan-400
          mb-5
        ">
          SYSTEM HEALTH
        </h3>

        {/* AI HEALTH */}
        <div className="space-y-4">

          {/* NEURAL SYNC */}
          <div>

            <div className="
              flex
              justify-between
              mb-1
              text-sm
            ">
              <span>Neural Sync</span>
              <span>98%</span>
            </div>

            <div className="
              h-3
              bg-[#0f172a]
              rounded-full
              overflow-hidden
            ">

              <div className="
                h-full
                w-[98%]
                bg-cyan-400
              " />

            </div>

          </div>

          {/* SERVER LOAD */}
          <div>

            <div className="
              flex
              justify-between
              mb-1
              text-sm
            ">
              <span>Server Load</span>
              <span>64%</span>
            </div>

            <div className="
              h-3
              bg-[#0f172a]
              rounded-full
              overflow-hidden
            ">

              <div className="
                h-full
                w-[64%]
                bg-purple-500
              " />

            </div>

          </div>

          {/* AVG FUEL */}
          <div>

            <div className="
              flex
              justify-between
              mb-1
              text-sm
            ">
              <span>Taxi Fuel Avg</span>
              <span>{avgFuel}%</span>
            </div>

            <div className="
              h-3
              bg-[#0f172a]
              rounded-full
              overflow-hidden
            ">

              <div
                className="
                  h-full
                  bg-green-400
                "
                style={{
                  width: `${avgFuel}%`
                }}
              />

            </div>

          </div>

        </div>

      </div>

      {/* CITY ALERTS */}
      <div className="
        bg-white/5
        border
        border-white/10
        rounded-3xl
        p-5
        backdrop-blur-xl
      ">

        <h3 className="
          text-xl
          font-black
          text-pink-400
          mb-4
        ">
          LIVE ALERTS
        </h3>

        <div className="space-y-3">

          <div className="
            bg-black/30
            rounded-xl
            p-3
            border
            border-white/5
          ">
            🌦 Weather: {weather}
          </div>

          {
            rushHour && (

              <div className="
                bg-orange-500/10
                rounded-xl
                p-3
                border
                border-orange-500/20
                text-orange-300
              ">
                🚦 Rush hour congestion active
              </div>
            )
          }

          {
            emergencyMode && (

              <div className="
                bg-red-500/10
                rounded-xl
                p-3
                border
                border-red-500/20
                text-red-300
                animate-pulse
              ">
                🚨 Emergency traffic override
              </div>
            )
          }

          <div className="
            bg-cyan-500/10
            rounded-xl
            p-3
            border
            border-cyan-500/20
          ">
            🚖 Active taxis: {taxis.length}
          </div>

          <div className="
            bg-pink-500/10
            rounded-xl
            p-3
            border
            border-pink-500/20
          ">
            🧍 Waiting passengers: {passengers.length}
          </div>

        </div>

      </div>

    </div>
  )
}

export default TacticalHUD