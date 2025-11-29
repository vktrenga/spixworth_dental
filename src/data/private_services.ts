
export type PrivateServiceDetail = {
    title: string;
    list: string[];
};

export type PrivateService = {
    title: string;
    image: string;
    cost: string;
    timing: string;
    description: string;
    details: PrivateServiceDetail[];
};

export type PrivateServiceData = {
    [key: string]: PrivateService;
};

export const privateServiceData: PrivateServiceData = {
  "private-dental-check-ups": {
    "title": "Private Dental Check-ups",
    "image": "/assets/image1.png",
    "cost": "£40 – £95",
    "timing": "20–30 minutes",
    "description": "Private check-ups offer extended consultation time, advanced screening, and flexible scheduling.",
    "details": [
      {
        "title": "What Private Check-ups Include",
        "list": [
          "Extended oral examination",
          "Personalised dental care plan",
          "Oral cancer screening",
          "Digital X-rays (extra cost)",
          "Gum health assessment"
        ]
      }
    ]
  },

  "teeth-whitening": {
    "title": "Teeth Whitening",
    "image": "/assets/image.png",
    "cost": "£250 – £650",
    "timing": "45–90 minutes (in-clinic) / 2–3 weeks (home kit)",
    "description": "Professional whitening brightens teeth using dentist-approved whitening systems.",
    "details": [
      {
        "title": "Types of Whitening",
        "list": [
          "Laser/LED in-clinic whitening",
          "Custom take-home whitening trays",
          "Combo whitening packages"
        ]
      }
    ]
  },

  "cosmetic-bonding": {
    "title": "Cosmetic Composite Bonding",
    "image": "/assets/image2.png",
    "cost": "£120 – £300 per tooth",
    "timing": "30–60 minutes per tooth",
    "description": "Composite bonding repairs chips, cracks, gaps, and improves tooth shape.",
    "details": [
      {
        "title": "What Bonding Fixes",
        "list": [
          "Gaps between teeth",
          "Uneven edges",
          "Minor chips",
          "Discolouration"
        ]
      }
    ]
  },

  "veneers": {
    "title": "Porcelain & Composite Veneers",
    "image": "/assets/image3.png",
    "cost": "Composite: £250–£450 | Porcelain: £650–£1,200 per tooth",
    "timing": "2–3 appointments over 1–3 weeks",
    "description": "Veneers provide a long-lasting cosmetic transformation for teeth.",
    "details": [
      {
        "title": "Types of Veneers",
        "list": [
          "Composite veneers",
          "Porcelain veneers",
          "Ultra-thin minimal prep veneers"
        ]
      }
    ]
  },

  "invisalign-and-clear-aligners": {
    "title": "Invisalign & Clear Aligners",
    "image": "/assets/image2.png",
    "cost": "£1,500 – £4,500",
    "timing": "3–18 months depending on case",
    "description": "Clear aligners gradually straighten teeth using removable trays.",
    "details": [
      {
        "title": "What Treatment Includes",
        "list": [
          "3D digital scan",
          "Custom-made aligners",
          "Regular progress checks",
          "Retainers after treatment"
        ]
      }
    ]
  },

  "dental-implants": {
    "title": "Dental Implants",
    "image": "/assets/image3.png",
    "cost": "£2,000 – £3,000 per implant (including crown)",
    "timing": "3–6 months (healing + restoration)",
    "description": "Dental implants replace missing teeth with permanent titanium-supported crowns.",
    "details": [
      {
        "title": "What Implants Include",
        "list": [
          "Implant placement",
          "Healing abutment",
          "Crown fitting",
          "Bone grafts if needed (extra cost)"
        ]
      }
    ]
  },

  "smile-makeovers": {
    "title": "Smile Makeovers",
    "image": "/assets/image.png",
    "cost": "£1,000 – £8,000+ (custom plan)",
    "timing": "2–12 weeks depending on treatment",
    "description": "Smile makeovers combine multiple cosmetic treatments to redesign your smile.",
    "details": [
      {
        "title": "Common Combination Treatments",
        "list": [
          "Whitening",
          "Bonding",
          "Veneers",
          "Aligners",
          "Gum contouring"
        ]
      }
    ]
  },

  "gum-contouring": {
    "title": "Gum Contouring / Gum Sculpting",
    "image": "/assets/image1.png",
    "cost": "£150 – £350 per tooth (or £800+ full arch)",
    "timing": "30–45 minutes",
    "description": "Gum contouring reshapes uneven gum lines to enhance smile symmetry.",
    "details": [
      {
        "title": "What It Helps With",
        "list": [
          "Gummy smiles",
          "Uneven gum levels",
          "Excess gum tissue"
        ]
      }
    ]
  },

  "private-hygiene-cleaning": {
    "title": "Private Hygiene Cleaning & Airflow",
    "image": "/assets/image3.png",
    "cost": "£60 – £120",
    "timing": "30–45 minutes",
    "description": "Private hygiene cleaning includes detailed stain removal and gum cleaning with Airflow.",
    "details": [
      {
        "title": "Types of Cleaning",
        "list": [
          "Standard scale & polish",
          "Airflow stain removal",
          "Deep periodontal cleaning"
        ]
      }
    ]
  },

  "private-crowns-and-bridges": {
    "title": "Private Crowns & Bridges",
    "image": "/assets/image1.png",
    "cost": "Crowns: £500 – £1,200 | Bridges: £1,200 – £2,500",
    "timing": "2–3 appointments over 2–4 weeks",
    "description": "Private crowns & bridges use premium materials like zirconia and ceramic.",
    "details": [
      {
        "title": "Options Available",
        "list": [
          "Zirconia crowns",
          "All-ceramic crowns",
          "Porcelain-fused-to-metal"
        ]
      }
    ]
  },

  "private-dentures": {
    "title": "Private Dentures",
    "image": "/assets/image.png",
    "cost": "£450 – £1,500 (partial) | £800 – £2,500 (full set)",
    "timing": "3–5 appointments over 3–6 weeks",
    "description": "Private dentures offer enhanced comfort, natural appearance, and premium materials.",
    "details": [
      {
        "title": "Types Available",
        "list": [
          "Flexible partial dentures",
          "Premium resin dentures",
          "Chrome framework dentures"
        ]
      }
    ]
  },

  "private-emergency-dental": {
    "title": "Private Same-Day Emergency Dental Care",
    "image": "/assets/image3.png",
    "cost": "£80 – £150 (call-out) + treatment cost",
    "timing": "30–60 minutes",
    "description": "Private emergency appointments offer quick pain relief and immediate treatment.",
    "details": [
      {
        "title": "Common Emergency Treatments",
        "list": [
          "Emergency fillings",
          "Abscess treatment",
          "Broken tooth repair",
          "Temporary crowns"
        ]
      }
    ]
  }
}
