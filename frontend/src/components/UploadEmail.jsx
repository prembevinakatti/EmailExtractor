import { useState } from "react"
import { uploadEmail } from "../services/api"

export default function UploadEmail() {

  const [file, setFile] = useState(null)

  const handleUpload = async () => {

    const res = await uploadEmail(file)

    console.log(res.data)
  }

  return (
    <div>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleUpload}>
        Upload Email
      </button>
    </div>
  )
}