import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/components/Toast";
import { ConfirmProvider } from "@/components/ConfirmDialog";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import ProtectedRoute from "@/components/ProtectedRoute";
import Layout from "@/components/Layout";
import LoginPage from "@/pages/LoginPage";

const OverviewPage = lazy(() => import("@/pages/OverviewPage"));
const UserMasterPage = lazy(() => import("@/pages/UserMasterPage"));
const RoleMasterPage = lazy(() => import("@/pages/RoleMasterPage"));
const ModuleMasterPage = lazy(() => import("@/pages/ModuleMasterPage"));
const MenuMasterPage = lazy(() => import("@/pages/MenuMasterPage"));
const RoleVsModulePage = lazy(() => import("@/pages/RoleVsModulePage"));
const RoleVsMenuPage = lazy(() => import("@/pages/RoleVsMenuPage"));
const UserAccessRightsPage = lazy(() => import("@/pages/UserAccessRightsPage"));
const UserHierarchyPage = lazy(() => import("@/pages/UserHierarchyPage"));

function PageFallback() {
  return <div className="flex items-center justify-center h-64 text-sm text-muted">Loading…</div>;
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ToastProvider>
          <ConfirmProvider>
            <AuthProvider>
              <Suspense fallback={<PageFallback />}>
                <Routes>
                  <Route path="/login" element={<LoginPage />} />
                  <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                    <Route path="/" element={<OverviewPage />} />
                    <Route path="/users" element={<UserMasterPage />} />
                    <Route path="/roles" element={<RoleMasterPage />} />
                    <Route path="/modules" element={<ModuleMasterPage />} />
                    <Route path="/menus" element={<MenuMasterPage />} />
                    <Route path="/role-module" element={<RoleVsModulePage />} />
                    <Route path="/role-menu" element={<RoleVsMenuPage />} />
                    <Route path="/access-rights" element={<UserAccessRightsPage />} />
                    <Route path="/hierarchy" element={<UserHierarchyPage />} />
                  </Route>
                </Routes>
              </Suspense>
            </AuthProvider>
          </ConfirmProvider>
        </ToastProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
