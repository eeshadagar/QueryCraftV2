function SQLDisplay({
  generatedSQL,
  corrected
}) {

  return (

    <div className="
      bg-zinc-950
      border
      border-zinc-800
      rounded-3xl
      p-8
      mb-8
    ">

      <div className="
        flex
        items-center
        justify-between
        mb-6
      ">

        <h2 className="
          text-3xl
          font-black
        ">
          Generated SQL
        </h2>

        {
          corrected && (

            <div className="
              bg-green-500/20
              text-green-400
              px-4
              py-2
              rounded-xl
              text-sm
              font-semibold
            ">

              Auto Corrected

            </div>

          )
        }

      </div>

      <pre className="
        bg-black
        border
        border-zinc-800
        rounded-2xl
        p-6
        overflow-auto
        text-cyan-400
        text-lg
      ">

        {generatedSQL || "-- SQL will appear here --"}

      </pre>

    </div>
  )
}

export default SQLDisplay