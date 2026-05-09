<BrowserRouter>
  <Routes>
    <Route path="/" element={<Gallery />} />
    <Route path="/gallery" element={<Gallery />} />
    <Route path="/admin/login" element={<Login />} />
    <Route path="/admin/dashboard" element={ <ProtectedRoute><Dashboard /></ProtectedRoute> } />
    <Route path="/admin/leads" element={ <ProtectedRoute><LeadsManager /></ProtectedRoute> } />
    <Route path="/admin/sections" element={ <ProtectedRoute><SectionManager /></ProtectedRoute> } />
    <Route path="/admin/services" element={ <ProtectedRoute><ServicesManager /></ProtectedRoute> } />
    <Route path="/admin/cases" element={ <ProtectedRoute><CasesManager /></ProtectedRoute> } />
    <Route path="/admin/tech" element={ <ProtectedRoute><TechManager /></ProtectedRoute> } />
    <Route path="/admin/testimonials" element={ <ProtectedRoute><TestimonialsManager /></ProtectedRoute> } />
    <Route path="/admin/gallery" element={ <ProtectedRoute><GalleryManager /></ProtectedRoute> } />
    <Route path="/admin/settings" element={ <ProtectedRoute><SettingsManager /></ProtectedRoute> } />
    <Route path="*" element={<NotFound />} />
  </Routes>
</BrowserRouter>