# NAYAYAM — Pre-Launch Professional Ethics & BCI Rule 36 Compliance Checklist

**Governing Framework:** Advocates Act, 1961 & Bar Council of India Rules (Part VI, Chapter II, Rule 36).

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

---

## 2. Bar Council of India Rule 36 Compliance Audit

| Item | Current Status | Verification / Approval Required |
|---|---|---|
| **Advocate & Practice Details** | Displays `Saksham Kaushik` (`Advocate \| Founder, Nayayam`). | Confirm exact advocate name and firm wording under applicable Bar Council guidelines. |
| **Office Address & Contact** | Displays office `545, Sukhna Enclave, Chandigarh – 160103, India`, `+91 8396990225`, `info@nayayam.in`. | Confirm office address is verified for public listing and `info@nayayam.in` / telephone are actively monitored. |
| **Academic Qualifications** | Lists `Master of Laws (LL.M.)` and `Bachelor of Laws (LL.B.)`. | Confirm exact degree titles match official records. |
| **Practice Areas (11 Pages)** | Factual scope notes covering Litigation, Service Law, Consumer Disputes, Corporate Compliance, Real Estate Law, Company Law, Labor Law, Corporate Advising, General Corporate, Intellectual Property Rights (IPR), and Constitutional Law. | **Flag for Counsel Review:** Confirm every listed bullet reflects matters actually undertaken or within intended scope, and note that Rule 36 permits stating areas of practice strictly as factual information without claiming "specialist" certification. |
| **Contact Inquiry Form** | Informational correspondence form preparing a `mailto:` draft to `info@nayayam.in`; contains explicit non-solicitation and non-confidentiality warnings; no "free consultation" or guaranteed outcome language. | **Flag for Counsel Review:** Confirm whether an interactive inquiry form (even informational) is desired under your local Bar guidelines, or if direct email/telephone listing alone is preferred. |
| **Nayayam Legal Insights** | All 4 entries are explicitly marked `SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH` with no fabricated citations. | **Mandatory Before Launch:** Replace sample templates with genuine, verified legal research articles authored by Advocate Saksham Kaushik (or hide sample templates prior to production go-live). |
| **Prohibited Claims Check** | Checked site-wide: zero testimonials, zero client names/logos, zero success rates/win percentages, zero "best/No. 1" claims, zero fabricated awards or years of experience. | Re-verify after any future content edits or SEO metadata updates. |
| **Disclaimer Modal & `/disclaimer`** | Session-level acknowledgment dialog (`BciDisclaimerModal`) + dedicated `/disclaimer` and `/privacy-policy` routes displaying the supplied BCI & intellectual property disclaimer text. | Confirm legal text with Advocate Saksham Kaushik before publishing live. |

---

## 3. Technical & SEO Pre-Launch Checks

- [ ] Confirm DNS, MX/email routing (`info@nayayam.in`), and SSL setup for `https://nayayam.in`.
- [ ] Verify `/sitemap.xml` and `/robots.txt` resolve properly in production.
- [ ] Verify embedded Google Maps pin on `/contact` accurately resolves to `545, Sukhna Enclave, Chandigarh – 160103`.
- [ ] Run `npm run lint` and `npm run build` after adding the final `.webp` assets in `/public/images/`.
