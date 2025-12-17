function Home() {
  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-4xl font-bold mb-2">Student Portfolio Project</h1>
        <p className="text-gray-700">
          Slovikovskyi • React, JS, .NET, backend.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">Labs</h2>
        <ul className="list-disc list-inside text-blue-700">
          <li>Lab 2 – Profile cards layout</li>
          <li>Lab 3 – Todo List (local state)</li>
          <li>Lab 4 – Todo List (MUI + Redux, dark/light)</li>
        </ul>
      </section>
    </div>
  )
}

export default Home
