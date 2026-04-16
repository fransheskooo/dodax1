## GreenLeaf Garden Store - Implementation TODO

### Phase 1: Dependencies & Core Models/DB ✅ [PENDING]
- [ ] Install dompdf dependency via execute_command
- [ ] Create migration for plant fields (care_level, sunlight_requirement)
- [ ] Update Product model with new fields/relationships/scopes
- [ ] Update ProductController validation/filters for new fields

### Phase 2: Observer + Mail + PDF ✅ [PENDING]
- [ ] Create app/Observers/OrderObserver.php
- [ ] Register observer in AppServiceProvider.php
- [ ] Create app/Mail/OrderConfirmationMail.php
- [ ] Create app/Services/PdfService.php

### Phase 3: Config & Seeds ✅ [PENDING]
- [ ] Update config/mail.php and guide .env
- [ ] Update CategorySeeder.php (plant categories)
- [ ] Update ProductSeeder.php (plant data)
- [ ] Update UserSeeder.php (admin/customer)

### Phase 4: Frontend Theming & Features ✅ [PENDING]
- [ ] Retheme resources/js/Pages/Home.jsx to GreenLeaf plants
- [ ] Update resources/js/Pages/Products/Index.jsx (add care/sun filters)
- [ ] Update AppLayout.jsx navbar branding
- [ ] Create/enhance Admin/Dashboard.jsx, Reports/Index.jsx
- [ ] Ensure Cart/Checkout/Order pages functional w/ plant theme

### Phase 5: Reports Enhancement & Complex Queries ✅ [PENDING]
- [ ] Enhance AdminController::reports() w/ date filter/PDF
- [ ] Add routes for PDF downloads
- [ ] Complex queries: top selling plants, sales by category/monthly

### Phase 6: Testing & Polish ✅ [PENDING]
- [ ] Update missing React components
- [ ] Run migrations/seeds
- [ ] Test end-to-end: auth/shop/cart/checkout/admin/reports
- [ ] Final attempt_completion w/ setup commands

**Progress: 0/20 steps complete**

