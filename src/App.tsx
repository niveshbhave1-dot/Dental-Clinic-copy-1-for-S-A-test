import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "@/pages/Index";
import Gallery from "@/pages/Gallery";
import Login from "@/pages/admin/Login";
import Dashboard from "@/pages/admin/Dashboard";
import LeadsManager from "@/pages/admin/LeadsManager";
import SectionManager from "@/pages/admin/SectionManager";
import ServicesManager from "@/pages/admin/ServicesManager";
import CasesManager from "@/pages/admin/CasesManager";
import TechManager from "@/pages/admin/TechManager";
import TestimonialsManager from "@/pages/admin/TestimonialsManager";
import GalleryManager from "@/pages/admin/GalleryManager";
import SettingsManager from "@/pages/admin/SettingsManager";
import ProtectedRoute from "@/components/admin/ProtectedRoute";
import NotFound from "@/pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/admin/login" element={<Login />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/leads"
          element={
            <ProtectedRoute>
              <LeadsManager />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/sections"
          element={
            <ProtectedRoute>
              <SectionManager />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/services"
          element={
            <ProtectedRoute>
              <ServicesManager />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/cases"
          element={
            <ProtectedRoute>
              <CasesManager />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/tech"
          element={
            <ProtectedRoute>
              <TechManager />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/testimonials"
          element={
            <ProtectedRoute>
              <TestimonialsManager />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/gallery"
          element={
            <ProtectedRoute>
              <GalleryManager />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute>
              <SettingsManager />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;