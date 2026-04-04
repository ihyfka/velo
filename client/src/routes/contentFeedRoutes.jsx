import { Route } from "react-router-dom";
import { ArticlePreview } from "../stage/article/ArticlePreview";
import { ArticleWriteup } from "../stage/article/ArticleWriteup";
import { ProfilePage } from "../stage/profile/ProfilePage";
//import ProfilePage from "../stage/pfp/gemini";
import { LibraryView } from "../stage/tabs/Library";
import { InboxView } from "../stage/tabs/Inbox";
import { MetricsView } from "../stage/tabs/Metrics";
import { HelpView } from "../stage/tabs/Help";
import { Toss } from "../stage/components/toss";
export const contentFeedRoutes = (
  <>
    <Route path="/feed">
      <Route index element={<ArticlePreview />} />
      <Route path="article/:id" element={<ArticleWriteup />} />
    </Route>
    <Route path="/library" element={<LibraryView />} />
    <Route path="/inbox" element={<InboxView />} />
    <Route path="/metrics" element={<MetricsView />} />
    <Route path="/help" element={<HelpView />} />
    <Route path="*" element={<Toss />} />
    <Route path="/me/profile" element={<ProfilePage />} />
  </>
);
