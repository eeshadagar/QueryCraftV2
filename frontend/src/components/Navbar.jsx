function Navbar({ selectedDB }) {

    return (

        <nav className="
            flex
            items-center
            justify-between
            px-8
            py-5
            border-b
            border-zinc-800
            bg-black
        ">

            {/* LEFT */}

            <div>

                <h1 className="
                    text-3xl
                    font-black
                    text-cyan-400
                ">

                    QueryCraft v2

                </h1>

                <div className="
                    text-zinc-400
                    text-sm
                    mt-1
                ">

                    Local AI Text-to-SQL

                </div>

            </div>

            {/* RIGHT */}

            <div className="
                bg-zinc-900
                border
                border-zinc-800
                px-5
                py-3
                rounded-2xl
                text-sm
                text-cyan-400
            ">

                {

                    selectedDB

                        ? `${selectedDB} database loaded`

                        : "No database loaded"

                }

            </div>

        </nav>

    )
}

export default Navbar