import { Route } from "react-router-dom";
import { ArticleFeed } from "../stage/article/ArticleFeed";
import { ArticleView } from "../stage/article/ArticleView";
import { ProfilePage } from "../stage/profile/ProfilePage";
import { LibraryView } from "../stage/tabs/Library";
import { InboxView } from "../stage/tabs/Inbox";
import { MetricsView } from "../stage/tabs/Metrics";
import { HelpView } from "../stage/tabs/Help";
import { Toss } from "../stage/components/toss";
export const contentFeedRoutes = (
  <>
    <Route path="/feed" index element={<ArticleFeed />} />
    <Route path="/article/:slug" element={<ArticleView />} />
    <Route path="/library" element={<LibraryView />} />
    <Route path="/inbox" element={<InboxView />} />
    <Route path="/metrics" element={<MetricsView />} />
    <Route path="/settings" element={<HelpView />} />
    <Route path="*" element={<Toss />} />
    <Route path="/profile" element={<ProfilePage />} />
    {/* profile should be /@username */}
  </>
);
