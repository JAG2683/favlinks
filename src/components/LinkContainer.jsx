import { useState } from 'react'
import Table from './Table'
import Form from './Form'

const LinkContainer = () => {

  const [favLinks, setFavLinks] = useState([
    { name: 'My Github', URL: 'https://Github.com/JAG2683' },
    { name: 'My Search Engine', URL: 'https://Google.com' },
    { name: 'React Docs', URL: 'https://React.dev' }
  ])

  const handleRemove = (index) => {
    const updatedLinks = favLinks.filter((link, i) => i !== index)
    setFavLinks(updatedLinks)
  }

  const handleSubmit = (favLink) => {
    setFavLinks([...favLinks, favLink])
  }

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-center mb-2">
        My Favorite Links
      </h1>

      <p className="text-gray-600 text-center mb-6">
        Add a new url with a name and link to the table.
      </p>

      <Table
        linkData={favLinks}
        removeLink={handleRemove}
      />

      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-3">
          Add New
        </h3>

        <Form handleSubmit={handleSubmit} />
      </div>
    </div>
  )
}

export default LinkContainer