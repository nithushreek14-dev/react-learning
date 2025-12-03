import { useLocation } from "react-router-dom";

const Search = () => {
  const query = new URLSearchParams(useLocation().search).get("q");
  return <h1>Search Results for: {query}</h1>;
};

export default Search;