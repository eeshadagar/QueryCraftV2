function ResultsTable({ results }) {

  if (results.length === 0) {

    return (

      <div className="
        bg-zinc-950
        border
        border-zinc-800
        rounded-3xl
        p-8
      ">

        <h2 className="
          text-3xl
          font-black
          mb-4
        ">
          Query Results
        </h2>

        <div className="
          text-zinc-500
          text-lg
        ">

          No results yet

        </div>

      </div>

    )
  }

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
        Query Results
      </h2>

      <div className="overflow-auto rounded-2xl">

        <table className="w-full">

          <thead className="
            bg-zinc-900
            sticky
            top-0
          ">

            <tr>

              {Object.keys(results[0]).map((key) => (

                <th
                  key={key}
                  className="
                    p-4
                    text-left
                    border-b
                    border-zinc-800
                  "
                >

                  {key}

                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {results.map((row, index) => (

              <tr
                key={index}
                className="
                  hover:bg-zinc-900/50
                  transition
                "
              >

                {Object.values(row).map((value, i) => (

                  <td
                    key={i}
                    className="
                      p-4
                      border-b
                      border-zinc-900
                    "
                  >

                    {value}

                  </td>

                ))}

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default ResultsTable