import { useState } from 'react';
import SearchBar from './components/SearchBar';
import Feed from './components/Feed';

function App() {

  const [ search, setSearch ] = useState("");
  const [ query, setQuery ] = useState("");

  return (
    <div className="min-h-screen p-6">
      <main className="max-w-3xl mx-auto">
        <header className="mb-6">
          <h1 className="text-2xl font-bold mb-3">Reddit Feed Clone</h1>
        </header>

        <SearchBar
          value={search}
          onChange={setSearch}
          onSubmit={() => setQuery(search)}
        />

        <Feed query={query}/>

        <footer className="mt-8 text-sm text-gray-500">Data from Reddit public JSON API - for learning/demo purposes.</footer>
      </main>
    </div>
  )
}

export default App
