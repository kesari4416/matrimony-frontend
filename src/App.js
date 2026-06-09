import "@/App.css";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Payment from "@/pages/Payment";
import Browse from "@/pages/Browse";
import ProfileDetail from "@/pages/ProfileDetail";
import MyDashboard from "@/pages/MyDashboard";
import MyProfile from "@/pages/MyProfile";
import AdminLayout from "@/pages/admin/AdminLayout";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminProfiles from "@/pages/admin/AdminProfiles";
import AdminCategories from "@/pages/admin/AdminCategories";
import AdminInterests from "@/pages/admin/AdminInterests";
import AdminUsers from "@/pages/admin/AdminUsers";

function PublicShell() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1"><Outlet /></main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PublicShell />}>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/pay" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
              <Route path="/browse" element={<ProtectedRoute requirePaid><Browse /></ProtectedRoute>} />
              <Route path="/profile/:id" element={<ProtectedRoute requirePaid><ProfileDetail /></ProtectedRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute><MyDashboard /></ProtectedRoute>} />
              <Route path="/my-profile" element={<ProtectedRoute requirePaid><MyProfile /></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminLayout /></ProtectedRoute>}>
                <Route index element={<AdminDashboard />} />
                <Route path="profiles" element={<AdminProfiles />} />
                <Route path="categories" element={<AdminCategories />} />
                <Route path="interests" element={<AdminInterests />} />
                <Route path="users" element={<AdminUsers />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
        <Toaster position="top-center" richColors />
      </AuthProvider>
      </LanguageProvider>
    </div>
  );
}

export default App;
