import React from "react"

const TableHeader = () => {
  return (
    <thead className="bg-gray-200">
      <tr>
        <th className="p-2 text-left">Name</th>
        <th className="p-2 text-left">URL</th>
        <th className="p-2 text-left">Remove</th>
      </tr>
    </thead>
  )
}

const TableBody = (props) => {
  const rows = props.linkData.map((row, index) => {
    return (
      <tr key={index} className="border-t">
        <td className="p-2">{row.name}</td>

        <td className="p-2">
          <a
            className="text-blue-600 hover:underline"
            href={row.URL}
          >
            {row.URL}
          </a>
        </td>

        <td className="p-2">
          <button
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            onClick={() => props.removeLink(index)}
          >
            Delete
          </button>
        </td>
      </tr>
    )
  })

  return <tbody>{rows}</tbody>
}

const Table = (props) => {
  return (
    <table className="w-full border border-gray-300 rounded">
      <TableHeader />
      <TableBody
        linkData={props.linkData}
        removeLink={props.removeLink}
      />
    </table>
  )
}

export default Table