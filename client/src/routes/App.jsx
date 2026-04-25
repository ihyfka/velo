import { useAuth } from "../context/AuthContext";
import { HomePage } from "../index/pages/HomePage";
import { Load } from "../load/Loading";
import { CreateArticle } from "../stage/editor/Editor";
import { ContentFeed } from "../stage/pages/ContentFeed";
import { Route, Routes } from "react-router-dom";
function App() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <Load />;
  if (!user) return <HomePage />;
  return (
    <Routes>
      <Route path="*" element={<ContentFeed />} />
      <Route path="/editor/create-new-article" element={<CreateArticle />} />
    </Routes>
  );
}
export default App;
