export interface Messages {
  header: {
    nav: {
      product: string;
      features: string;
      pricing: string;
      docs: string;
    };
    cta: string;
  };
  hero: {
    headline: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
  };
  socialProof: {
    title: string;
  };
  features: {
    title: string;
    subtitle: string;
    items: {
      orchestration: {
        title: string;
        description: string;
      };
      skills: {
        title: string;
        description: string;
      };
      multichannel: {
        title: string;
        description: string;
      };
      devtools: {
        title: string;
        description: string;
      };
      nocode: {
        title: string;
        description: string;
      };
      enterprise: {
        title: string;
        description: string;
      };
    };
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: {
      create: {
        title: string;
        description: string;
      };
      skills: {
        title: string;
        description: string;
      };
      deploy: {
        title: string;
        description: string;
      };
    };
  };
  pricing: {
    title: string;
    subtitle: string;
    note: string;
    tiers: {
      free: {
        name: string;
        price: string;
        period: string;
        description: string;
        features: string[];
        cta: string;
      };
      pro: {
        name: string;
        price: string;
        period: string;
        description: string;
        popular: boolean;
        features: string[];
        cta: string;
      };
      enterprise: {
        name: string;
        price: string;
        period: string;
        description: string;
        features: string[];
        cta: string;
      };
    };
  };
  faq: {
    title: string;
    items: {
      whatIsUpchat: {
        question: string;
        answer: string;
      };
      howDifferent: {
        question: string;
        answer: string;
      };
      whatSkills: {
        question: string;
        answer: string;
      };
      deployment: {
        question: string;
        answer: string;
      };
      security: {
        question: string;
        answer: string;
      };
      support: {
        question: string;
        answer: string;
      };
    };
  };
  cta: {
    title: string;
    subtitle: string;
    emailPlaceholder: string;
    button: string;
    note: string;
  };
  footer: {
    product: {
      title: string;
      links: {
        features: string;
        pricing: string;
        docs: string;
        api: string;
      };
    };
    company: {
      title: string;
      links: {
        about: string;
        blog: string;
        careers: string;
        contact: string;
      };
    };
    resources: {
      title: string;
      links: {
        guides: string;
        tutorials: string;
        community: string;
        support: string;
      };
    };
    legal: {
      title: string;
      links: {
        privacy: string;
        terms: string;
        security: string;
      };
    };
    copyright: string;
    description: string;
  };
}