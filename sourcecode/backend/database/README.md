# BarangayConnect – database notes for the Java side

* `schema.sql` – tables. Everything is scoped by `barangay_code` (the PSGC code of the barangay).
* Location dropdowns (Province → City/Municipality → Barangay) use the official PSGC data at https://psgc.gitlab.io/api
  (`/provinces.json`, `/districts.json` for Metro Manila, `/provinces/{code}/cities-municipalities.json`,
  `/cities-municipalities/{code}/barangays.json`). For production, import that data into your own table and serve it from your server.
* Barangay picture: `images/barangays/<psgc_code>.jpg` (e.g. `041025001.jpg`). No file = blank background.
* Officials, About page, announcements, requests and complaints are NOT hard-coded. Each barangay admin enters their own data;
  nobody can look up every barangay's real officials from a public source.
* Every request must check the logged-in user's role and `barangay_code` on the SERVER. Never trust the browser.

UI data layer (swap for REST calls): `S()/save()` in `barangay.js`, `BCS` in `store.js` (accounts, session, requests, complaints).
Suggested endpoints: POST /auth/register, POST /auth/login, GET/PUT /barangay/about, GET/POST/PUT/DELETE /officials,
GET/POST /document-requests, PATCH /document-requests/{id}/status, GET/POST /complaints, POST /complaints/{id}/reply,
GET/POST /announcements.
