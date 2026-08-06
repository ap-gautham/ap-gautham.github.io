// Single source of truth for the publication list.
// To add a paper: copy an entry, put it at the top of its year, and fill in the
// fields. `role` drives the badge; `url` is what the title links to. Set
// `preprint: true` while it is on arXiv only — published papers say nothing.

export type Role = "first" | "equal" | "co";

export interface Publication {
  title: string;
  authors: string;          // "et al." is fine; wrap your own name in **double asterisks**
  venue: string;            // journal, volume, page — or "arXiv:xxxx.xxxxx"
  year: number;
  url: string;
  role: Role;
  preprint?: boolean;       // true if not yet in a journal — shown as a "Preprint" tag
  note?: string;            // e.g. "under review", "accepted"
}

export const publications: Publication[] = [
  {
    title:
      "Presaging Doppler beaming discoveries of double white dwarfs during the Rubin LSST era",
    authors: "**Adamane Pallathadka, G.**, Zenati, Y., Zakamska, N. L., et al.",
    venue: "arXiv:2602.13137",
    year: 2026,
    url: "https://doi.org/10.48550/arXiv.2602.13137",
    role: "first",
    preprint: true,
    note: "under review",
  },
  {
    title:
      "Double White Dwarf Binaries in SDSS-V DR19: A catalog of DA white dwarf binaries and constraints on the binary population",
    authors: "**Adamane Pallathadka, G.**, Chandra, V., Zakamska, N. L., et al.",
    venue: "The Astrophysical Journal, 1002, 207",
    year: 2026,
    url: "https://doi.org/10.3847/1538-4357/ae593f",
    role: "first",
  },
  {
    title:
      "Double White Dwarf Binaries in SDSS-V DR19: The discovery of a rare DA+DQ white dwarf binary with 31 hour orbital period",
    authors: "**Adamane Pallathadka, G.**, Chandra, V., Gänsicke, B. T., et al.",
    venue: "The Astrophysical Journal, 999, 251",
    year: 2026,
    url: "https://doi.org/10.3847/1538-4357/ae3c9f",
    role: "first",
  },
  {
    title: "ASASSN-24fw: Candidate Gas-rich Circumsecondary Disk Occultation of a Main-sequence Star",
    authors: "Zakamska, N. L., **Pallathadka, G. A.**, Bizyaev, D., et al.",
    venue: "The Astronomical Journal, 171, 95",
    year: 2026,
    url: "https://doi.org/10.3847/1538-3881/ae1fd9",
    role: "co",
  },
  {
    title: "Sloan Digital Sky Survey V: Pioneering Panoptic Spectroscopy",
    authors: "Kollmeier, J. A., Rix, H.-W., Aerts, C., et al.",
    venue: "The Astronomical Journal, 171, 52",
    year: 2026,
    url: "https://doi.org/10.3847/1538-3881/ae0576",
    role: "co",
  },
  {
    title: "Searching for Ultra-light Dark Matter in Spatial Correlations of White Dwarf Structure",
    authors: "Crumpler, N. R., Zakamska, N. L., **Adamane Pallathadka, G.**, et al.",
    venue: "The Astrophysical Journal, 997, 273",
    year: 2026,
    url: "https://doi.org/10.3847/1538-4357/ae2d03",
    role: "co",
  },
  {
    title:
      "Old Universe, Young SNe Ia: A Statistical Analysis of Type Ia Supernova Progenitor Age from TITAN Host Galaxies, and Implications for Cosmology",
    authors: "Murakami, Y. S., Tweddle, J. W., Wiseman, P., et al.",
    venue: "Submitted",
    year: 2026,
    url: "https://scholar.google.com/citations?user=kkTqe-MAAAAJ&hl=en",
    role: "co",
    preprint: true,
  },
  {
    title:
      "Resolution-corrected White Dwarf Gravitational Redshifts Validate Fifth-generation Sloan Digital Sky Survey Wavelength Calibration and Enable Accurate Mass–Radius Tests",
    authors: "Arseneau, S. M., Hermes, J. J., Zakamska, N. L., et al.",
    venue: "The Astrophysical Journal, 991, 190",
    year: 2025,
    url: "https://doi.org/10.3847/1538-4357/adf8dd",
    role: "co",
  },
  {
    title: "A Large Catalog of DA White Dwarf Characteristics Using SDSS and Gaia Observations",
    authors: "Crumpler, N. R., Chandra, V., Zakamska, N. L., et al.",
    venue: "The Astrophysical Journal, 989, 24",
    year: 2025,
    url: "https://doi.org/10.3847/1538-4357/ade9a9",
    role: "co",
  },
  {
    title: "The Nineteenth Data Release of the Sloan Digital Sky Survey",
    authors: "SDSS Collaboration, **Adamane Pallathadka, G.**, Aghakhanloo, M., et al.",
    venue: "arXiv:2507.07093",
    year: 2025,
    url: "https://doi.org/10.48550/arXiv.2507.07093",
    role: "co",
    preprint: true,
    note: "accepted, AAS journals",
  },
  {
    title:
      "Cataclysmic variables from Sloan Digital Sky Survey V (2020–2023) identified using machine learning",
    authors: "Inight, K., Gänsicke, B. T., Schwope, A., Anderson, S. F., et al.",
    venue: "Monthly Notices of the Royal Astronomical Society, 536, 1057",
    year: 2025,
    url: "https://doi.org/10.1093/mnras/stae2524",
    role: "co",
  },
  {
    title: "Discovery of a Proto–White Dwarf with a Massive Unseen Companion",
    authors: "**Adamane Pallathadka, G.**, Chandra, V., Zakamska, N. L., et al.",
    venue: "The Astrophysical Journal, 968, 42",
    year: 2024,
    url: "https://doi.org/10.3847/1538-4357/ad3e86",
    role: "first",
  },
  {
    title:
      "Detection of the Temperature Dependence of the White Dwarf Mass–Radius Relation with Gravitational Redshifts",
    authors: "Crumpler, N. R., Chandra, V., Zakamska, N. L., et al.",
    venue: "The Astrophysical Journal, 977, 237",
    year: 2024,
    url: "https://doi.org/10.3847/1538-4357/ad8ddc",
    role: "co",
  },
  {
    title: "Measuring the Mass–Radius Relation of White Dwarfs Using Wide Binaries",
    authors: "Arseneau, S., Chandra, V., Hwang, H.-C., Zakamska, N. L., et al.",
    venue: "The Astrophysical Journal, 963, 17",
    year: 2024,
    url: "https://doi.org/10.3847/1538-4357/ad2168",
    role: "co",
  },
  {
    title: "Reconciling hints on axion-like-particles from high-energy gamma rays with stellar bounds",
    authors: "**Gautham, A. P.**, Calore, F., Carenza, P., et al.",
    venue: "Journal of Cosmology and Astroparticle Physics, 2021, 036",
    year: 2021,
    url: "https://doi.org/10.1088/1475-7516/2021/11/036",
    role: "equal",
  },
  {
    title:
      "Cosmological implications of electromagnetically interacting dark matter: milli-charged particles and atoms with singly and doubly charged dark matter",
    authors: "**Gautham A., P.** and Sethi, S.",
    venue: "Journal of Cosmology and Astroparticle Physics, 2020, 039",
    year: 2020,
    url: "https://doi.org/10.1088/1475-7516/2020/03/039",
    role: "first",
  },
];

export const roleLabel: Record<Role, string> = {
  first: "First author",
  equal: "Equal contribution",
  co: "Co-author",
};
