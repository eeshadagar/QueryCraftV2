function Pipeline({ pipeline }) {

  return (

    <div className="
      bg-zinc-950
      border
      border-zinc-800
      rounded-3xl
      p-8
      mb-8
    ">

      <h2 className="
        text-3xl
        font-black
        mb-6
      ">
        AI Pipeline
      </h2>

      <div className="space-y-4">

        {pipeline.map((step, index) => (

          <div
            key={index}
            className="
              bg-zinc-900
              border
              border-zinc-800
              rounded-2xl
              p-5
              flex
              items-center
              gap-4
            "
          >

            <div className="
              w-10
              h-10
              rounded-full
              bg-cyan-500/20
              text-cyan-400
              flex
              items-center
              justify-center
              font-bold
            ">

              ✓

            </div>

            <div className="text-lg">

              {step}

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Pipeline