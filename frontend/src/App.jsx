import Dashboard from "./components/Dashboard"

function App() {

  return (

    <div
      className="
        min-h-screen
        text-white
        overflow-hidden
        bg-[#030712]
        relative
      "
    >

      {/* BACKGROUND GLOW */}
      <div className="
        absolute
        top-[-200px]
        left-[-200px]
        w-[500px]
        h-[500px]
        bg-cyan-500/20
        blur-[140px]
        rounded-full
      " />

      <div className="
        absolute
        bottom-[-200px]
        right-[-200px]
        w-[500px]
        h-[500px]
        bg-purple-500/20
        blur-[140px]
        rounded-full
      " />

      {/* GRID OVERLAY */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          pointer-events-none
        "
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(to right, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 p-6">
        <Dashboard />
      </div>

    </div>
  )
}

export default App