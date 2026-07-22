import { useState, useEffect } from "react";

function App() {
  const [jokes, setJokes] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getJokes() {
      try {
        const response = await fetch(
          `https://api.freeapi.app/api/v1/public/randomjokes`,
        );
        const data = await response.json();
        setJokes(data.data.data);
      } catch (error) {
        setError(true);
      }
    }
    getJokes();
  }, []);

  if (error) {
    return (
      <>
        <div className="min-h-screen bg-gray-900 flex justify-center items-center flex-col">
          <h3 className=" text-7xl text-red-700 uppercase font-serif font-semibold mb-9">
            Error getting Jokes
          </h3>
          <p className="text-mauve-400 font-medium text-4xl border border-cyan-100 p-4 rounded-2xl hover:cursor-pointer hover:bg-gray-800" onClick={() => {window.location.reload()}}>Refresh the page</p>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 text-center">
          <h1 className="mb-3 uppercase text-cyan-300/80">Daily laughs</h1>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {jokes.map((joke) => {
            return (
              <div
                key={joke.id}
                className="rounded-2xl border border-white/10 bg-white/10 p-6"
              >
                <h3 className="mb-4 text-lg font-semibold leading-7 text-white">
                  {joke.content}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
