import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import {ApolloProvider} from '@apollo/client/react';
import { Home, Locations, RickAndMorty } from "./pages"
import client from "./api/graphqlClient";

export default function App() {

  return (
    <ApolloProvider client={client}>
    <Router>
      <nav>
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/locations">Locations</NavLink>
          </li>
          <li>
            <NavLink to="/ram">Rick and Morty</NavLink>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route path="/*" element={<Home />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/ram" element={<RickAndMorty />} />
      </Routes>
    </Router>
    </ApolloProvider>
  )
}
