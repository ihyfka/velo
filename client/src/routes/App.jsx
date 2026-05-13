import { useAuth } from "../context/AuthContext";
import { HomePage } from "../index/pages/HomePage";
import { Load } from "../load/Loading";
import { NotFound } from "./404";
import { CreateArticle } from "../stage/editor/Editor";
import { ContentFeed } from "../stage/pages/ContentFeed";
import { Route, Routes, Navigate } from "react-router-dom";
import { ServerDownScreen } from "../load/ServerDownScreen";
import { OfflineScreen } from "../load/Offline";
import { Settings } from "../stage/tabs/Settings";

function App() {
  const { user, isLoading, currentStatus } = useAuth();
  if (isLoading) return <Load />;

  if (!user) {
    if (currentStatus === "offline") return <OfflineScreen />;
    return (
      <Routes>
        <Route path="/*" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    );
  }
  if (user && currentStatus === "server_error") return <ServerDownScreen />;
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
