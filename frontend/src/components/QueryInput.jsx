import { useState } from "react"

import axios from "axios"

import UploadSection from "./UploadSection"

function QueryInput({

    setSchema,
    setGeneratedSQL,
    setResults,
    setPipeline,
    setCorrected,
    loading,
    setLoading,
    setHistory,
    setSelectedDB

}) {

    const [query, setQuery] =
        useState("")

    const generateSQL = async () => {

        if (!query) return

        try {

            setLoading(true)

            setPipeline([

                "Retrieving relevant schema...",
                "Generating SQL..."

            ])

            const response =
                await axios.post(

                    "http://127.0.0.1:8000/generate-sql/",

                    {
                        query: query
                    }

                )

            console.log(response.data)

            // GENERATED SQL

            setGeneratedSQL(
                response.data.sql
            )

            // RESULTS

            if (

                response.data.result &&
                response.data.result.data

            ) {

                setResults(
                    response.data.result.data
                )

            }

            // AUTO CORRECTION

            setCorrected(
                response.data.corrected
            )

            // PIPELINE

            setPipeline([

                "Schema retrieved",
                "SQL generated",
                "Validation passed",
                "Query executed"

            ])

            if (
                response.data.corrected
            ) {

                setPipeline(prev => [

                    ...prev,
                    "Auto-correction applied"

                ])
            }

            // QUERY HISTORY

            setHistory(prev => [

                query,
                ...prev

            ])

        }

        catch (error) {

            console.error(error)

            alert(
                "Failed to generate SQL"
            )

        }

        finally {

            setLoading(false)

        }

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

            {/* TITLE */}

            <h1 className="
                text-5xl
                font-black
                mb-6
            ">

                Ask Your Database Anything

            </h1>

            {/* UPLOAD SECTION */}

            <UploadSection
                setSchema={setSchema}
                setSelectedDB={
                    setSelectedDB
                }
            />

            {/* QUERY INPUT */}

            <textarea

                value={query}

                onChange={(e) =>
                    setQuery(e.target.value)
                }

                placeholder="
                    Show all employees...
                "

                className="
                    w-full
                    h-52
                    bg-zinc-900
                    border
                    border-zinc-800
                    rounded-3xl
                    p-6
                    text-lg
                    outline-none
                    focus:border-cyan-500
                    mb-6
                "
            />

            {/* SUGGESTIONS */}

            <div className="
                flex
                gap-3
                flex-wrap
                mb-6
            ">

                {

                    [

                        "Show all employees",

                        "Find highest salaries",

                        "Average marks by course",

                        "Show recent orders"

                    ].map((suggestion) => (

                        <button

                            key={suggestion}

                            onClick={() =>
                                setQuery(suggestion)
                            }

                            className="
                                bg-zinc-900
                                border
                                border-zinc-800
                                px-4
                                py-2
                                rounded-xl
                                hover:bg-zinc-800
                                transition
                            "
                        >

                            {suggestion}

                        </button>

                    ))

                }

            </div>

            {/* GENERATE BUTTON */}

            <button

                onClick={generateSQL}

                disabled={loading}

                className="
                    bg-cyan-500
                    hover:bg-cyan-400
                    disabled:opacity-50
                    px-8
                    py-4
                    rounded-2xl
                    text-lg
                    font-bold
                    transition
                "
            >

                {

                    loading
                        ? "Generating..."
                        : "Generate SQL"

                }

            </button>

        </div>
    )
}

export default QueryInput