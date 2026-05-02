import { useAuth } from "../context/AuthContext";
import { HomePage } from "../index/pages/HomePage";
import { Load } from "../load/Loading";
import { NotFound } from "./404";
import { ContentFeed } from "../stage/pages/ContentFeed";
import { Route, Routes, Navigate, Outlet } from "react-router-dom";

function App() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <Load />;
  if (!user) return <HomePage />;
  return (
    <Routes>
      <Route
        path="/"
        element={user ? <Navigate to="/feed" replace /> : <HomePage />}
      >
        <Route path="/feed" element={<ContentFeed />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
export default App;
