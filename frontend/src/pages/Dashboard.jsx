import { useState } from "react"

import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"
import QueryInput from "../components/QueryInput"
import SQLDisplay from "../components/SQLDisplay"
import ResultsTable from "../components/ResultsTable"
import Pipeline from "../components/Pipeline"

function Dashboard() {

  // SCHEMA

  const [schema, setSchema] = useState("")

  // GENERATED SQL

  const [generatedSQL, setGeneratedSQL] =
    useState("")

  // QUERY RESULTS

  const [results, setResults] = useState([])

  // PIPELINE STATES

  const [pipeline, setPipeline] =
    useState([])

  // AUTO CORRECTION

  const [corrected, setCorrected] =
    useState(false)

  // LOADING

  const [loading, setLoading] =
    useState(false)

  // QUERY HISTORY

  const [history, setHistory] =
    useState([])

  const [selectedDB, setSelectedDB] =
    useState("")

  return (

    <div className="
      min-h-screen
      bg-black
      text-white
    ">

      {/* NAVBAR */}

      <Navbar
    selectedDB={selectedDB}
    schema={schema}
/>

      {/* MAIN LAYOUT */}

      <div className="flex">

        {/* SIDEBAR */}
   <Sidebar
    schema={schema}
    history={history}
    setSchema={setSchema}
    selectedDB={selectedDB}
    setSelectedDB={setSelectedDB}
/>

        {/* MAIN CONTENT */}

        <main className="
          flex-1
          p-8
          overflow-auto
        ">

          {/* QUERY INPUT */}

          <QueryInput
            setSchema={setSchema}
            setGeneratedSQL={
              setGeneratedSQL
            }
            setResults={setResults}
            setPipeline={setPipeline}
            setCorrected={setCorrected}
            loading={loading}
            setLoading={setLoading}
            setHistory={setHistory}
            setSelectedDB={setSelectedDB}
          />

          {/* PIPELINE */}

          <Pipeline
            pipeline={pipeline}
          />

          {/* SQL OUTPUT */}

          <SQLDisplay
            generatedSQL={generatedSQL}
            corrected={corrected}
          />

          {/* RESULTS TABLE */}

          <ResultsTable
            results={results}
          />

        </main>

      </div>

    </div>
  )
}

export default Dashboard