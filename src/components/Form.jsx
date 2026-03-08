import { useState } from "react"

const Form = (props) => {

  const [formData, setFormData] = useState({
    name: "",
    URL: ""
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  const onFormSubmit = (event) => {
    event.preventDefault()

    props.handleSubmit(formData)

    setFormData({
      name: "",
      URL: ""
    })
  }

  return (
    <form
      onSubmit={onFormSubmit}
      className="flex gap-3 items-center"
    >
      <input
        className="border p-2 rounded w-40"
        type="text"
        name="name"
        placeholder="Link Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        className="border p-2 rounded w-60"
        type="text"
        name="URL"
        placeholder="Link URL"
        value={formData.URL}
        onChange={handleChange}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Submit
      </button>
    </form>
  )
}

export default Form