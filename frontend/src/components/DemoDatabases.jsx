import API from "../services/api"

function DemoDatabases({

    setSchema,
    setSelectedDB

}) {

    const demos = [

        "employees",
        "students",
        "ecommerce"

    ]

    const loadDemo = async (name) => {

        try {

            const response =
                await API.get(

                    `/load-demo/${name}`

                )

            console.log(response.data)

            // UPDATE SCHEMA

            setSchema(
                response.data.schema
            )

            // UPDATE CURRENT DB

            setSelectedDB(name)

        }

        catch (error) {

            console.error(error)

            alert(
                "Failed to load database"
            )

        }

    }

    return (

        <div>

            <h2 className="
                text-xl
                font-bold
                mb-4
            ">

                Demo Databases

            </h2>

            <div className="
                space-y-3
            ">

                {

                    demos.map((demo) => (

                        <button

                            key={demo}

                            onClick={() =>
                                loadDemo(demo)
                            }

                            className="
                                w-full
                                bg-zinc-900
                                hover:bg-zinc-800
                                border
                                border-zinc-800
                                p-4
                                rounded-2xl
                                transition
                                text-left
                                capitalize
                            "
                        >

                            {demo} DB

                        </button>

                    ))

                }

            </div>

        </div>
    )
}

export default DemoDatabases