function CommandFeed({ logs }) {

  return (

    <div className="
      h-[500px]
      overflow-hidden
      bg-[#081018]/90
      border
      border-cyan-500/20
      rounded-3xl
      p-5
      shadow-[0_0_40px_rgba(34,211,238,0.15)]
    ">

      {/* HEADER */}
      <div className="
        flex
        items-center
        justify-between
        mb-5
      ">

        <h2 className="
          text-cyan-400
          text-2xl
          font-black
        ">
          📡 Live Command Feed
        </h2>

        <div className="
          text-green-400
          text-xs
          animate-pulse
        ">
          LIVE
        </div>

      </div>

      {/* LOGS */}
      <div className="
        space-y-3
        h-[420px]
        overflow-y-auto
        pr-2
      ">

        {
          logs.map((log, index) => (

            <div
              key={index}
              className="
                bg-cyan-500/5
                border
                border-cyan-500/10
                rounded-2xl
                p-3
                text-sm
                text-gray-300
                animate-fadeIn
              "
            >

              <div className="
                text-cyan-400
                text-xs
                mb-1
              ">
                AI EVENT
              </div>

              {log}

            </div>

          ))
        }

      </div>

    </div>
  )
}

export default CommandFeed