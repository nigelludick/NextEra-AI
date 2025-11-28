// Resume Template Configurations
// Each template defines structure, styling, and content guidelines

export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  bestFor: string[];
  allowsCustomization: boolean;
  supportsPhoto: boolean;
  colorScheme: {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    background: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    headingSize: string;
    bodySize: string;
  };
  layout: {
    columns: number;
    spacing: string;
    margins: string;
  };
  sections: {
    order: string[];
    required: string[];
    optional: string[];
  };
  formatting: {
    bulletStyle: string;
    dateFormat: string;
    maxBulletLength: number;
    emphasisStyle: string;
  };
  toneGuidelines: {
    style: string;
    voice: string;
    keywords: string[];
    avoid: string[];
  };
}

export const resumeTemplates: ResumeTemplate[] = [
  {
    id: "formal-corporate",
    name: "Formal / Corporate Resume",
    description: "Traditional, professional layout perfect for corporate environments, finance, law, and established industries.",
    allowsCustomization: false,
    supportsPhoto: false,
    bestFor: [
      "Corporate positions",
      "Finance and banking",
      "Legal professions", 
      "Government roles",
      "Senior executive positions",
      "Traditional industries"
    ],
    colorScheme: {
      primary: "#000000",
      secondary: "#333333", 
      accent: "#666666",
      text: "#000000",
      background: "#FFFFFF"
    },
    typography: {
      headingFont: "Times New Roman, serif",
      bodyFont: "Times New Roman, serif",
      headingSize: "14pt",
      bodySize: "11pt"
    },
    layout: {
      columns: 1,
      spacing: "standard",
      margins: "1 inch all sides"
    },
    sections: {
      order: [
        "contact",
        "summary", 
        "experience",
        "education",
        "skills",
        "certifications"
      ],
      required: ["contact", "experience", "education"],
      optional: ["summary", "skills", "certifications", "awards"]
    },
    formatting: {
      bulletStyle: "• Standard bullets",
      dateFormat: "Month Year - Month Year",
      maxBulletLength: 2,
      emphasisStyle: "Bold for headings, no italics"
    },
    toneGuidelines: {
      style: "Formal and professional",
      voice: "Third person, achievement-focused",
      keywords: [
        "managed", "led", "achieved", "implemented", "developed",
        "increased", "reduced", "improved", "delivered", "executed"
      ],
      avoid: [
        "I/me pronouns", "casual language", "creative expressions",
        "overly technical jargon", "abbreviations without explanation"
      ]
    }
  },

  {
    id: "creative",
    name: "Creative Resume", 
    description: "Vibrant, expressive design for creative professionals in marketing, design, media, and artistic fields.",
    allowsCustomization: true,
    supportsPhoto: true,
    bestFor: [
      "Graphic designers",
      "Marketing professionals",
      "Content creators",
      "Media professionals",
      "Artists and photographers",
      "UX/UI designers"
    ],
    colorScheme: {
      primary: "#2D3748",
      secondary: "#4A5568",
      accent: "#E53E3E",
      text: "#1A202C", 
      background: "#F7FAFC"
    },
    typography: {
      headingFont: "Montserrat, sans-serif",
      bodyFont: "Open Sans, sans-serif", 
      headingSize: "16pt",
      bodySize: "10pt"
    },
    layout: {
      columns: 2,
      spacing: "creative",
      margins: "0.75 inch"
    },
    sections: {
      order: [
        "header",
        "creative-summary",
        "skills-grid",
        "projects",
        "experience", 
        "portfolio-links"
      ],
      required: ["header", "creative-summary", "portfolio-links"],
      optional: ["projects", "awards", "education"]
    },
    formatting: {
      bulletStyle: "▸ Creative arrows or custom icons",
      dateFormat: "MMM YYYY",
      maxBulletLength: 3,
      emphasisStyle: "Color accents and varied typography"
    },
    toneGuidelines: {
      style: "Expressive and dynamic",
      voice: "First person acceptable, creative flair encouraged",
      keywords: [
        "created", "designed", "conceptualized", "innovated", "crafted",
        "visualized", "branded", "collaborated", "inspired", "transformed"
      ],
      avoid: [
        "Overly formal language", "generic corporate speak",
        "too much text", "boring descriptions"
      ]
    }
  },

  {
    id: "modern",
    name: "Modern Resume",
    description: "Sleek, clean design with subtle colors and modern typography. Perfect for tech-adjacent and contemporary roles.",
    allowsCustomization: true,
    supportsPhoto: true,
    bestFor: [
      "Tech companies",
      "Startups",
      "Digital marketing",
      "Product management",
      "Consulting",
      "Modern corporations"
    ],
    colorScheme: {
      primary: "#1A365D",
      secondary: "#2D3748", 
      accent: "#3182CE",
      text: "#2D3748",
      background: "#FFFFFF"
    },
    typography: {
      headingFont: "Inter, sans-serif",
      bodyFont: "Inter, sans-serif",
      headingSize: "14pt", 
      bodySize: "10pt"
    },
    layout: {
      columns: 1,
      spacing: "modern",
      margins: "0.8 inch"
    },
    sections: {
      order: [
        "profile",
        "skills",
        "experience", 
        "projects",
        "education"
      ],
      required: ["profile", "skills", "experience"],
      optional: ["projects", "certifications", "languages"]
    },
    formatting: {
      bulletStyle: "Clean minimal bullets",
      dateFormat: "MMM YYYY",
      maxBulletLength: 2,
      emphasisStyle: "Subtle color accents and skill bars"
    },
    toneGuidelines: {
      style: "Professional yet approachable",
      voice: "Clear, concise, results-oriented",
      keywords: [
        "optimized", "streamlined", "enhanced", "collaborated", "delivered",
        "scaled", "automated", "analyzed", "facilitated", "coordinated"
      ],
      avoid: [
        "Overly casual tone", "excessive technical details",
        "long paragraphs", "outdated terminology"
      ]
    }
  },

  {
    id: "minimal",
    name: "Minimal Resume",
    description: "Ultra-clean, simple design focused on readability and content. Ideal for any industry where clarity is key.",
    allowsCustomization: true,
    supportsPhoto: false,
    bestFor: [
      "Any industry",
      "ATS-friendly applications",
      "Print-friendly formats",
      "Academic positions",
      "Healthcare",
      "Education"
    ],
    colorScheme: {
      primary: "#000000",
      secondary: "#4A5568",
      accent: "#718096", 
      text: "#000000",
      background: "#FFFFFF"
    },
    typography: {
      headingFont: "Arial, sans-serif",
      bodyFont: "Arial, sans-serif",
      headingSize: "12pt",
      bodySize: "10pt"
    },
    layout: {
      columns: 1,
      spacing: "minimal",
      margins: "1 inch"
    },
    sections: {
      order: [
        "contact",
        "summary",
        "experience",
        "skills", 
        "education"
      ],
      required: ["contact", "experience", "education"],
      optional: ["summary", "skills", "certifications"]
    },
    formatting: {
      bulletStyle: "• Simple bullets only",
      dateFormat: "MM/YYYY",
      maxBulletLength: 1,
      emphasisStyle: "Bold headings only, no other formatting"
    },
    toneGuidelines: {
      style: "Clear and direct",
      voice: "Concise, no fluff",
      keywords: [
        "accomplished", "responsible for", "managed", "completed", "achieved",
        "supported", "assisted", "maintained", "organized", "coordinated"
      ],
      avoid: [
        "Flowery language", "unnecessary adjectives", 
        "long sentences", "complex formatting"
      ]
    }
  },

  {
    id: "tech-focused", 
    name: "Tech-Focused Resume",
    description: "Optimized for IT, software development, data science, and engineering roles with emphasis on technical skills and metrics.",
    allowsCustomization: true,
    supportsPhoto: false,
    bestFor: [
      "Software developers",
      "Data scientists", 
      "DevOps engineers",
      "System administrators",
      "Cybersecurity professionals",
      "Technical architects"
    ],
    colorScheme: {
      primary: "#1A202C",
      secondary: "#2D3748",
      accent: "#00D9FF",
      text: "#1A202C",
      background: "#FFFFFF"
    },
    typography: {
      headingFont: "JetBrains Mono, monospace",
      bodyFont: "Source Sans Pro, sans-serif", 
      headingSize: "13pt",
      bodySize: "10pt"
    },
    layout: {
      columns: 1,
      spacing: "technical",
      margins: "0.75 inch"
    },
    sections: {
      order: [
        "contact",
        "tech-stack",
        "experience",
        "projects", 
        "education",
        "certifications",
        "github-links"
      ],
      required: ["contact", "tech-stack", "experience", "projects"],
      optional: ["education", "certifications", "github-links"]
    },
    formatting: {
      bulletStyle: "→ Technical arrows",
      dateFormat: "YYYY-MM",
      maxBulletLength: 2,
      emphasisStyle: "Code-style formatting for technical terms"
    },
    toneGuidelines: {
      style: "Technical and precise",
      voice: "Metrics-driven, quantifiable achievements",
      keywords: [
        "developed", "architected", "optimized", "automated", "deployed",
        "scaled", "integrated", "debugged", "refactored", "implemented"
      ],
      avoid: [
        "Non-technical fluff", "vague descriptions",
        "missing metrics", "outdated technologies"
      ]
    }
  }
];

// Template content structure for each resume type
export const templateStructures = {
  "formal-corporate": {
    sections: {
      contact: {
        fields: ["fullName", "phone", "email", "address", "linkedIn"],
        format: "centered, formal layout"
      },
      summary: {
        length: "3-4 lines",
        focus: "Years of experience, key achievements, career objective",
        tone: "Professional, third-person"
      },
      experience: {
        format: "Company Name | Job Title | Dates\n• Achievement-focused bullets\n• Quantified results\n• Action verbs",
        bulletCount: "3-5 per role"
      },
      education: {
        format: "Degree | Institution | Year\nGPA (if 3.5+), Honors, Relevant Coursework"
      },
      skills: {
        format: "Categorized list: Technical Skills, Leadership Skills, Languages"
      }
    }
  },
  
  "creative": {
    sections: {
      header: {
        fields: ["name", "title", "contact", "tagline"],
        format: "Large, stylized name with creative title"
      },
      "creative-summary": {
        length: "2-3 lines",
        focus: "Creative vision, unique value proposition, passion",
        tone: "Expressive, first-person acceptable"
      },
      "skills-grid": {
        format: "Visual grid with proficiency indicators, color-coded categories"
      },
      projects: {
        format: "Project Name | Role | Impact\nBrief description with visual elements or links"
      },
      "portfolio-links": {
        format: "Website, Behance, Dribbble, Instagram, etc."
      }
    }
  },

  "modern": {
    sections: {
      profile: {
        length: "2-3 lines",
        focus: "Professional brand, core competencies, value proposition",
        tone: "Confident, results-oriented"
      },
      skills: {
        format: "Skill bars or tags with proficiency levels"
      },
      experience: {
        format: "Clean timeline with company logos (if space), quantified achievements"
      },
      projects: {
        format: "Project cards with tech stack, outcomes, links"
      }
    }
  },

  "minimal": {
    sections: {
      contact: {
        fields: ["name", "phone", "email", "city"],
        format: "Simple, left-aligned"
      },
      summary: {
        length: "2 lines maximum",
        focus: "Core qualifications only",
        tone: "Direct, no embellishment"
      },
      experience: {
        format: "Job Title, Company, Dates\n• One-line bullets only\n• Essential information only"
      }
    }
  },

  "tech-focused": {
    sections: {
      "tech-stack": {
        format: "Languages: Python, JavaScript, Java\nFrameworks: React, Django, Spring\nTools: Docker, AWS, Git\nDatabases: PostgreSQL, MongoDB"
      },
      experience: {
        format: "Software Engineer | Company | Dates\n→ Built X using Y, resulting in Z% improvement\n→ Metrics-heavy bullets with technical details"
      },
      projects: {
        format: "Project Name | Tech Stack | GitHub Link\nQuantified impact, technical challenges solved"
      },
      "github-links": {
        format: "GitHub: github.com/username\nPortfolio: portfolio-site.com\nLinkedIn: linkedin.com/in/username"
      }
    }
  }
};

// Helper function to get template by ID
export function getResumeTemplate(templateId: string): ResumeTemplate | undefined {
  return resumeTemplates.find(template => template.id === templateId);
}

// Helper function to get all template names for selection
export function getTemplateOptions() {
  return resumeTemplates.map(template => ({
    id: template.id,
    name: template.name,
    description: template.description,
    bestFor: template.bestFor
  }));
}