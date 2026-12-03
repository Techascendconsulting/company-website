# Tech Ascend Consulting

This React and Vite website introduces Tech Ascend Consultancy Limited and its two business arms. The landing page contains the professional development, BA WorkXP, business consulting, company, reviews and contact sections. Each section has a linkable address.

## Local development

```sh
npm ci
npm run dev
```

Run `npm run lint` to check the code and `npm run build` to generate the static site in `dist/`. Run `npm run preview` to check the production build locally.

## Launch content

- **Enquiries.** Professional and business enquiry buttons open separate prefilled email subjects at `info@techascend.co.uk`. Confirm the monitored recipient and who handles each enquiry type. If on-site lead capture is needed, confirm the destination and data-handling requirements before wiring up a submission service.
- **Reviews.** The Reviews section reserves space for verified material. Supply the official Trustpilot profile and any approved, consented video testimonials before publishing reviews.
- **Company details.** Confirm the approved wordmark, any company registration details and public credentials to add to the company section.
- **Images.** The hero uses an original generated illustration of a workplace discussion in photographic style. The optional `photos` entries in `src/App.tsx` support images for For Professionals, BA WorkXP, For Businesses and company credibility. Put approved images in `public/images/` and set the matching entry with a filename and alt text. Each configured placement uses the same responsive component and loads on demand.
