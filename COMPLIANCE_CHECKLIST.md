# NAYAYAM — Pre-Launch Professional Ethics & BCI Rule 36 Compliance Checklist

**Governing Framework:** Advocates Act, 1961 & Bar Council of India Rules (Part VI, Chapter II, Rule 36, including the 2008 proviso permitting basic informational websites).

> **Important Note:** Including a disclaimer modal or `/disclaimer` page does not automatically cure non-compliant advertising or solicitation elsewhere on a website. Every page, headline, meta tag, and asset must be verified prior to public deployment at `https://nayayam.in`.

---

## 1. Mandatory Asset & Identity Verification (Action Required Before Launch)

- [ ] **Official Logo Assets Missing from Repository:**
  - Place authentic files at:
    - `/public/images/nayayam-logo-original.webp`
    - `/public/images/nayayam-logo-transparent.webp`
    - `/public/images/nayayam-monogram.webp`
  - Verify the favicon (`app/icon.tsx`) is updated with or replaced by the authentic N monogram extracted from the official logo.
- [ ] **Founder Photograph Missing from Repository:**
  - Place authentic advocate portrait at `/public/images/saksham-kaushik.webp` (unmodified facial identity, advocate attire, no artificial props).
- [ ] **Court Photography (Optional Enhancement):**
  - If real, licensed photographs of the Supreme Court of India, Punjab and Haryana High Court (Chandigarh), or Delhi High Court are added to `/public/images/courts/`, verify licensing and ensure captions do not imply official affiliation or a physical office inside court premises.

---

## 2. Bar Council of India Rule 36 Compliance Audit

| Item | Current Status | Verification / Approval Required |
|---|---|---|
| **Advocate Name & Enrolment** | Displays `Saksham Kaushik` and Enrolment `PH-4506/2022`. | Confirm exact Bar Council state roll spelling and enrolment certificate match (`PH-4506/2022`). |
| **Office Address & Contact** | Displays sole office `545, Sukhna Enclave, Chandigarh – 160103, India`, `+91 8396990225`, `advocatesakshamkaushik@gmail.com`. | Confirm office address is verified for public listing and telephone/email are actively monitored. |
| **Academic Qualifications** | Lists `LL.B. – SRM University` and `LL.M. – Amity University`. | Confirm exact degree titles and convocation/university naming match official records. |
| **Firm Name ("NAYAYAM") vs. Individual Advocate Practice** | Presented as an independent legal practice founded by Advocate Saksham Kaushik (`Advocate | Founder, Nayayam`). | **Flag for Counsel Review:** Verify whether under Bar Council of India / Punjab & Haryana Bar Council guidelines any trade/practice name registration or solo-advocate nomenclature requires specific wording (e.g., clarifying sole proprietorship/chambers status rather than implying an incorporated partnership). |
| **Practice Areas (9 Pages)** | Factual scope lists across Constitutional, Civil, Land & Property, Public Authorities (DDA, MCD, HSVP, HSIIDC), Tenders, Commercial, Service, Criminal, and Research/Advisory. | **Flag for Counsel Review:** Confirm every listed sub-bullet reflects matters actually undertaken or within intended scope, and note that Rule 36 permits stating areas of practice strictly as factual information without claiming "specialist" certification. |
| **Jurisdictions & India Map** | Highlights Chandigarh as sole office, Supreme Court of India, prior Delhi High Court practice, and other High Courts "through appropriate professional arrangements". | Confirm wording accurately reflects Supreme Court appearance structure (e.g., engagement with Advocate-on-Record where required under Supreme Court Rules, 2013). |
| **Contact Inquiry Form** | Informational correspondence form preparing a `mailto:` draft; contains explicit non-solicitation and non-confidentiality warnings; no "free consultation" or guaranteed outcome language. | **Flag for Counsel Review:** Confirm whether an interactive inquiry form (even informational) is desired under your local Bar guidelines, or if direct email/telephone listing alone is preferred. |
| **Nayayam Legal Insights** | All 4 entries are explicitly marked `SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH` with no fabricated citations. | **Mandatory Before Launch:** Replace sample templates with genuine, verified legal research articles authored by Advocate Saksham Kaushik (or hide sample templates prior to production go-live). |
| **Prohibited Claims Check** | Checked site-wide: zero testimonials, zero client names/logos, zero success rates/win percentages, zero "best/No. 1" claims, zero fabricated awards or years of experience. | Re-verify after any future content edits or SEO metadata updates. |
| **Disclaimer Modal & `/disclaimer`** | Session-level acknowledgment dialog (`BciDisclaimerModal`) + dedicated `/disclaimer` and `/privacy-policy` routes. | Confirm legal text with Advocate Saksham Kaushik before publishing live. |

---

## 3. Technical & SEO Pre-Launch Checks

- [ ] Confirm DNS and SSL setup for `https://nayayam.in`.
- [ ] Verify `/sitemap.xml` and `/robots.txt` resolve properly in production.
- [ ] Verify embedded Google Maps pin on `/contact` accurately resolves to `545, Sukhna Enclave, Chandigarh – 160103`.
- [ ] Run `npm run lint` and `npm run build` after adding the final `.webp` assets in `/public/images/`.
