# Firebase CMS — Setup & Migration Guide

This project's admin dashboard is a **single-file implementation**:
`src/components/admin/AdminDashboard.tsx`. It mounts in different modes from the
thin route wrappers under `src/app/admin/*`.

---

## 1. Create the Firebase project

1. Go to <https://console.firebase.google.com> → **Add project** (any name, e.g. `asif-portfolio`).
2. No Google Analytics needed for this.

## 2. Register a Web app & copy config

1. Project overview → click the **Web (`</>`)** icon → register app (nickname only).
2. Copy the shown config values into `.env.local` (copy from `.env.example`):

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_ADMIN_EMAILS=your-admin-email@example.com
```

## 3. Enable Authentication

1. Build → **Authentication** → Get started.
2. Enable **Google** as a sign-in provider.
3. Make sure `asif20sial@gmail.com` can sign in and use the dashboard; no
   password is stored in this application.

## 4. Create Firestore

1. Build → **Firestore Database** → Create database (production mode).
2. Pick a region near your users.

## 5. Enable Storage

1. Build → **Storage** → Get started (production mode).

## 6. Configure admin authorization (2 places)

1. **Rules:** `firestore.rules` and `storage.rules` authorize
   `asif20sial@gmail.com` directly by its Firebase Auth email claim.
2. **UI allowlist:** keep `NEXT_PUBLIC_ADMIN_EMAILS=asif20sial@gmail.com`.

## 7. Deploy the rules

With the Firebase CLI (`npm i -g firebase-tools`, then `firebase login`,
`firebase use --add`):

```bash
firebase deploy --only firestore:rules,storage
```

(Or paste both files' contents in Console → Firestore/Storage → Rules.)

## 8. Migrate the existing projects

```bash
npm i -D firebase-admin
# download service account key as service-account.json (see script header)
npx tsx scripts/migrate-projects.mjs
```

Seeds the seven deployed projects from `src/data/projects.ts` as published
documents. Existing documents outside that set are left alone; the legacy
Time Twist document is unpublished and retained as a draft.

## 9. Verify the public site picks Firestore up

`src/lib/firestore-server.ts` reads **published** projects, `order` ASC. When Firebase is
unconfigured or unavailable, the public portfolio falls back to the static data
in `src/data/projects.ts`. Once Firebase is configured, Firestore is the source
of truth: an empty collection means there are no published project cards.

## 10. Test the security rules

Quick checks (Console → Firestore → Rules playground, or the emulator):

| Who                              | Action                          | Expected |
| -------------------------------- | ------------------------------- | -------- |
| Signed out                       | list projects (published=true)  | ✅ allow |
| Signed out                       | read a draft project            | ❌ deny  |
| Signed out                       | create/update/delete project    | ❌ deny  |
| Non-admin signed-in user         | update project                  | ❌ deny  |
| Admin UID                        | create/update/delete project    | ✅ allow |
| Anyone                           | create message (contact form)   | ✅ allow |
| Anyone                           | read messages collection        | ❌ deny  |
| Admin UID                        | upload image <5 MB image type   | ✅ allow |
| Anyone                           | upload any file                 | ❌ deny  |
| Signed out                       | read project image              | ✅ allow |

## 11. Run & deploy the app

```bash
npm run dev      # develop
npm run build    # production build
npm start        # serve production build
```

Admin routes: `/admin/login` → sign in with the Firebase account → redirected
to `/admin`. All admin pages send `noindex` robots metadata.

## Notes

- Project documents use the **slug as the document ID** (`projects/{slug}`),
  which keeps public URLs clean (`/projects/drive-hub`) and makes rules simple.
- Deleting a project whose image lives under `portfolio/projects/{slug}/`
  removes the stored file (best-effort).
- The contact form writes to `messages` via the API route with validation and
  rate limiting; reads are admin-only per rules.
