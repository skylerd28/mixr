import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import { HomePage } from "@/pages/HomePage";
import { MessagesPage } from "@/pages/MessagesPage";
import { NetworkPage } from "@/pages/NetworkPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { PublicProfilePage } from "@/pages/PublicProfilePage";
import { OpportunitiesPage } from "@/pages/OpportunitiesPage";
import { PulsePage } from "@/pages/PulsePage";
import { PlaceholderPage } from "@/pages/PlaceholderPage";
import { SettingsPage } from "@/pages/SettingsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/home" replace />} />
        <Route path="home" element={<HomePage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="edit" element={<ProfilePage />} />
        <Route path="discover" element={<NetworkPage />} />
        <Route path="network" element={<Navigate to="/discover" replace />} />
        <Route path="u/:profileSlug" element={<PublicProfilePage />} />
        <Route path="messages" element={<MessagesPage />} />
        <Route path="opportunities" element={<OpportunitiesPage />} />
        <Route path="analytics" element={<PulsePage />} />
        <Route path="saved" element={<PlaceholderPage title="Saved" />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Route>
    </Routes>
  );
}
