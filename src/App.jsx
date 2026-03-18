import { useMemo, useState } from "react";
import useFetch from "./hooks/useFetch";
import useDebouncing from "./hooks/debouncing";

const App = () => {
  const { data = [], loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/todos"
  );
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncing(query);

  const filteredPosts = useMemo(() => {
    if (!debouncedQuery.trim()) return data;
    const lowercasedQuery = debouncedQuery.toLowerCase();
    return data.filter(post => post.title.toLowerCase().includes(lowercasedQuery));
  }, [data, debouncedQuery]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>Posts</h1>
      <p className="status">
        Showing {filteredPosts.length}{" "}
        {filteredPosts.length === 1 ? "result" : "results"}{" "}
        {debouncedQuery && <>for "{debouncedQuery}"</>}
      </p>
      <input
        className="appInput"
        value={query}
        placeholder="Search Input..."
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {filteredPosts.length ? (
          filteredPosts.map((post) => <li key={post.id}>{post.title}</li>)
        ) : (
          <li>No matches. Try adjusting the filter.</li>
        )}
      </ul>
    </div>
  );
};

export default App;
