import { useAuth } from "../context/AuthContext";
import { HomePage } from "../index/pages/HomePage";
import { Load } from "../load/Loading";
import { NotFound } from "./404";
import { CreateArticle } from "../stage/editor/Editor";
import { ContentFeed } from "../stage/pages/ContentFeed";
import { Route, Routes, Navigate } from "react-router-dom";

function App() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <Load />;
  if (!user) {
    return (
      <Routes>
        <Route path="/*" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/feed" replace />} />
      <Route path="/*" element={<ContentFeed />} />
      <Route path="/editor/create-new-article" element={<CreateArticle />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
export default App;
