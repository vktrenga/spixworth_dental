export type ServiceDetail = 
  | string
  | {
      title: string;
      description?: string;
      list?: string[];
      duration?: string;
      cost?: string;
      why?: string[];
      note?: string;
    }
  | Array<{
      title: string;
      description?: string;
      list?: string[];
      duration?: string;
      cost?: string;
      why?: string[];
      note?: string;
    }>;

export const serviceData: Record<string, { title: string; image: string; description: string; details:ServiceDetail }> = {
  "routine-check-ups-and-0ral-examinations": {
    "title": "Routine Check-ups & Oral Examinations",
    "image": "/assets/image1.png",
    "description": "Regular dental check-ups are essential for maintaining good oral health. Under the NHS, routine examinations help detect early signs of tooth decay, gum disease, infections, and other oral problems before they become serious.",
    "details": [
      {
        "title": "NHS Routine Check-ups & Oral Examinations",
        "list": [
          "Full examination of teeth, gums, and mouth",
          "Checking for cavities, plaque, and tartar",
          "Early screening for gum disease",
          "Oral cancer check",
          "Advice on brushing, flossing, and diet",
          "Review of your medical history",
          "X-rays if necessary (charged separately under NHS Band 1)"
        ]
      },
      {
        "title": "Why Routine Check-ups Are Important",
        "list": [
          "Prevents serious dental problems",
          "Saves money by avoiding future treatments",
          "Helps maintain strong, healthy teeth",
          "Ensures early diagnosis of oral conditions",
          "Advice on brushing, flossing, and diet",
          "Offers personalised advice based on your oral health",
          "X-rays if necessary (charged separately under NHS Band 1)"
        ]
      },
      {
        "title": "How Often Should You Visit?",
        "list": [
          "NHS dentists recommend a check-up every 6 to 24 months, depending on your oral health needs. Your dentist will advise the best interval for you."
        ]
      }
    ]
  },

  "urgent-and-emergency-dental-care": {
    "title": "Urgent & Emergency Dental Care",
    "image": "/assets/image2.png",
    "description": "NHS urgent dental care provides fast treatment for severe pain, swelling, infections, bleeding, or trauma affecting the teeth or mouth.",
    "details": [
      {
        "title": "What Counts as Emergency Dental Care?",
        "list": [
          "Severe toothache not controlled by painkillers",
          "Dental infection causing swelling",
          "Accidents or trauma to mouth or teeth",
          "Uncontrolled bleeding after tooth extraction",
          "Broken or knocked-out teeth",
          "Mouth ulcers lasting more than 2 weeks"
        ]
      },
      {
        "title": "What Is Included in NHS Urgent Care?",
        "list": [
          "Assessment of the urgent issue",
          "Same-day pain relief",
          "Emergency treatment (e.g., temporary fillings, extraction)",
          "Antibiotics if needed",
          "Referral to specialists in severe cases"
        ]
      }
    ]
  },

  "fillings": {
    "title": "Fillings",
    "image": "/assets/image3.png",
    "description": "NHS fillings restore teeth damaged by decay. They help prevent further deterioration and restore chewing function.",
    "details": [
      {
        "title": "Types of Fillings Offered",
        "list": [
          "Silver amalgam (standard NHS option)",
          "White composite (if clinically needed on front teeth)",
          "Glass ionomer fillings"
        ]
      },
      {
        "title": "What the Treatment Includes",
        "list": [
          "Removing decayed material",
          "Cleaning the cavity",
          "Applying filling material",
          "Shaping and polishing"
        ]
      }
    ]
  },

  "root-canal-treatment": {
    "title": "Root Canal Treatment",
    "image": "/assets/image4.png",
    "description": "Root canal treatment removes infected tissue inside a tooth to save it from extraction.",
    "details": [
      {
        "title": "When You Need Root Canal Treatment",
        "list": [
          "Severe tooth pain",
          "Sensitivity to hot and cold",
          "Swelling around the tooth",
          "Deep decay or damage to the nerve"
        ]
      },
      {
        "title": "What the Procedure Includes",
        "list": [
          "Removing infected pulp",
          "Cleaning root canals",
          "Sealing the tooth",
          "Adding a filling or crown if needed"
        ]
      }
    ]
  },

  "crowns-and-bridges": {
    "title": "Crowns & Bridges",
    "image": "/assets/image5.png",
    "description": "Crowns and bridges restore damaged, weak, or missing teeth to improve function and appearance.",
    "details": [
      {
        "title": "NHS Crowns",
        "list": [
          "Used for broken or heavily filled teeth",
          "Made of metal, porcelain, or a combination",
          "Protects and strengthens the tooth"
        ]
      },
      {
        "title": "NHS Bridges",
        "list": [
          "Replaces one or more missing teeth",
          "Anchored to nearby teeth",
          "Helps restore chewing and smile appearance"
        ]
      }
    ]
  },

  "dentures": {
    "title": "Dentures",
    "image": "/assets/image6.png",
    "description": "NHS dentures replace missing teeth and help restore speech, oral function, and appearance.",
    "details": [
      {
        "title": "Types of Dentures under NHS",
        "list": [
          "Full dentures",
          "Partial dentures",
          "Acrylic base with metal or plastic components"
        ]
      },
      {
        "title": "What the Treatment Covers",
        "list": [
          "Initial impressions",
          "Fitting appointments",
          "Adjustments after placement"
        ]
      }
    ]
  },

  "tooth-extractions": {
    "title": "Tooth Extractions",
    "image": "/assets/image.png",
    "description": "NHS extractions remove severely decayed or damaged teeth that cannot be restored.",
    "details": [
      {
        "title": "Reasons for Extraction",
        "list": [
          "Severe decay",
          "Infection",
          "Impacted wisdom teeth",
          "Broken teeth beyond repair"
        ]
      },
      {
        "title": "Procedure Includes",
        "list": [
          "Local anaesthetic",
          "Removing the tooth safely",
          "Guidance for aftercare",
          "Pain management advice"
        ]
      }
    ]
  },

  "orthodontic-treatment": {
    "title": "Orthodontic Treatment (Braces)",
    "image": "/assets/image1.png",
    "description": "NHS orthodontic treatment is available mainly for under-18s with significant dental misalignment affecting function or health.",
    "details": [
      {
        "title": "Who Is Eligible?",
        "list": [
          "Children under 18 with moderate/severe crowding",
          "Bite issues affecting chewing or speech",
          "Cases scoring high on IOTN scale"
        ]
      },
      {
        "title": "What Treatment Includes",
        "list": [
          "Fixed braces",
          "Regular adjustment visits",
          "Retainers after treatment"
        ]
      }
    ]
  },

  "scale-and-polish": {
    "title": "Scale & Polish (Cleaning)",
    "image": "/assets/image2.png",
    "description": "NHS scale and polish removes plaque, tartar, and stains to reduce gum disease and improve oral hygiene.",
    "details": [
      {
        "title": "What the Procedure Includes",
        "list": [
          "Plaque removal",
          "Tartar removal",
          "Polishing teeth",
          "Basic gum cleaning"
        ]
      },
      {
        "title": "Benefits",
        "list": [
          "Fresher breath",
          "Reduced gum inflammation",
          "Prevents gum disease",
          "Improves appearance"
        ]
      }
    ]
  },

  "dental-x-rays": {
    "title": "Dental X-rays",
    "image": "/assets/image3.png",
    "description": "X-rays help dentists diagnose hidden problems such as decay, infections, bone loss, and impacted teeth.",
    "details": [
      {
        "title": "Why X-rays Are Needed",
        "list": [
          "Detect hidden decay",
          "Check bone levels",
          "Assess wisdom teeth",
          "Monitor root canals"
        ]
      },
      {
        "title": "Types of X-rays",
        "list": [
          "Bitewing",
          "Periapical",
          "Panoramic (if referred)"
        ]
      }
    ]
  }
}