import { useState } from "react"

import API from "../services/api"

function UploadSection({ setSchema }) {

  const [file, setFile] = useState(null)

  const [uploading, setUploading] =
    useState(false)

  const uploadDatabase = async () => {

    if (!file) return

    try {

      setUploading(true)

      const formData = new FormData()

      formData.append("file", file)

      const response = await API.post(
        "/upload-db/",
        formData
      )

      setSchema(response.data.schema)

      alert("Database uploaded successfully")

    } catch (error) {

      console.error(error)

      alert("Upload failed")

    } finally {

      setUploading(false)
    }
  }

  return (

    <div className="
      flex
      items-center
      gap-4
      mb-6
      flex-wrap
    ">

      {/* FILE INPUT */}

      <input
        type="file"
        accept="
          .db,
          .sqlite,
          .sqlite3,
          .csv,
          .xlsx
        "
        onChange={(e) =>
          setFile(e.target.files[0])
        }
        className="
          bg-zinc-900
          border
          border-zinc-800
          rounded-2xl
          px-4
          py-3
          text-sm
          file:mr-4
          file:rounded-xl
          file:border-0
          file:bg-cyan-500
          file:px-4
          file:py-2
          file:text-white
          file:cursor-pointer
        "
      />

      {/* UPLOAD BUTTON */}

      <button
        onClick={uploadDatabase}
        disabled={uploading}
        className="
          bg-purple-500
          hover:bg-purple-400
          disabled:opacity-50
          px-6
          py-3
          rounded-2xl
          font-semibold
          transition
        "
      >

        {
          uploading
            ? "Uploading..."
            : "Upload Database"
        }

      </button>

    </div>
  )
}

export default UploadSection