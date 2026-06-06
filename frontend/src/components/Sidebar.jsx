import DemoDatabases from "./DemoDatabases"

function Sidebar({
  schema,
  history,
  setSchema,
  selectedDB,
  setSelectedDB
}) {

  return (

    <aside className="
      w-80
      min-h-screen
      border-r
      border-zinc-800
      bg-zinc-950/80
      p-6
      overflow-auto
    ">
        <div className="mb-8">

    <h2 className="
        text-xl
        font-bold
        mb-4
    ">
        Loaded Database
    </h2>

    <div className="
        bg-zinc-900
        border
        border-zinc-800
        rounded-2xl
        p-4
        text-cyan-400
    ">

        {
            selectedDB
            ? selectedDB
            : "No database loaded"
        }

    </div>

</div>

      {/* SCHEMA */}

      <div className="mb-10">

        <h2 className="
          text-xl
          font-bold
          mb-4
        ">
          Database Schema
        </h2>

        <div className="
          bg-zinc-900
          rounded-2xl
          p-4
          text-sm
          border
          border-zinc-800
          max-h-72
          overflow-auto
        ">

          <pre className="
            whitespace-pre-wrap
          ">
            {
              schema ||
              "No database loaded"
            }
          </pre>

        </div>

      </div>

      {/* DEMO DATABASES */}

<DemoDatabases
    setSchema={setSchema}
    setSelectedDB={setSelectedDB}
/>

      {/* QUERY HISTORY */}

      <div className="mt-10">

        <h2 className="
          text-xl
          font-bold
          mb-4
        ">
          Query History
        </h2>

        <div className="space-y-3">

          {
            history.length === 0 && (

              <div className="
                text-zinc-500
                text-sm
              ">

                No queries yet

              </div>

            )
          }

          {history.map((item, index) => (

            <div
              key={index}
              className="
                bg-zinc-900
                border
                border-zinc-800
                p-4
                rounded-xl
                text-sm
              "
            >

              {item}

            </div>

          ))}

        </div>

      </div>

    </aside>
  )
}

export default Sidebar