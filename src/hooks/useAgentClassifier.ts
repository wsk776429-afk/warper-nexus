import { useCallback } from "react";

export type AgentType = 
  | "chat" 
  | "math" 
  | "finance" 
  | "education" 
  | "code"
  | "image"
  | "business"
  | "legal"
  | "travel"
  | "fitness"
  | "medical"
  | "news";

interface ClassifierRule {
  agent: AgentType;
  keywords: string[];
  weight: number;
}

const CLASSIFIER_RULES: ClassifierRule[] = [
  {
    agent: "math",
    keywords: ["solve", "calculate", "integral", "derivative", "equation", "matrix", "math", "algebra", "geometry", "calculus", "sum", "multiply", "divide", "subtract", "formula", "proof", "theorem"],
    weight: 1,
  },
  {
    agent: "finance",
    keywords: ["stock", "crypto", "market", "finance", "invest", "portfolio", "trading", "bitcoin", "ethereum", "dividend", "earnings", "revenue", "profit", "loss", "budget", "expense"],
    weight: 1,
  },
  {
    agent: "code",
    keywords: ["error", "bug", "code", "javascript", "python", "react", "api", "function", "variable", "debug", "compile", "programming", "developer", "typescript", "html", "css", "database", "sql"],
    weight: 1,
  },
  {
    agent: "education",
    keywords: ["explain", "homework", "teach", "lesson", "learn", "study", "exam", "test", "quiz", "school", "university", "course", "subject", "student", "teacher", "tutor"],
    weight: 1,
  },
  {
    agent: "image",
    keywords: ["image", "render", "picture", "illustration", "draw", "design", "visual", "art", "graphic", "photo", "generate image", "create image", "make picture"],
    weight: 1.2,
  },
  {
    agent: "business",
    keywords: ["business", "kpi", "swot", "roi", "strategy", "startup", "entrepreneur", "marketing", "sales", "revenue", "growth", "market share", "competitive", "b2b", "b2c"],
    weight: 1,
  },
  {
    agent: "legal",
    keywords: ["legal", "contract", "agreement", "clause", "law", "lawyer", "attorney", "court", "lawsuit", "rights", "liability", "compliance", "regulation", "patent", "copyright"],
    weight: 1,
  },
  {
    agent: "travel",
    keywords: ["flight", "hotel", "travel", "trip", "vacation", "destination", "booking", "airport", "tourist", "itinerary", "passport", "visa", "luggage", "resort", "cruise"],
    weight: 1,
  },
  {
    agent: "fitness",
    keywords: ["workout", "diet", "calorie", "exercise", "gym", "fitness", "muscle", "weight", "cardio", "nutrition", "protein", "healthy", "training", "running", "yoga"],
    weight: 1,
  },
  {
    agent: "medical",
    keywords: ["symptom", "medical", "pain", "doctor", "health", "medicine", "disease", "treatment", "diagnosis", "hospital", "prescription", "vaccine", "infection", "surgery"],
    weight: 1.1,
  },
  {
    agent: "news",
    keywords: ["news", "headline", "research", "report", "article", "journalist", "media", "current events", "politics", "election", "economy", "world news", "breaking"],
    weight: 1,
  },
];

export const useAgentClassifier = () => {
  const classifyQuery = useCallback((text: string): AgentType => {
    if (!text || text.trim().length === 0) {
      return "chat";
    }

    const lowerText = text.toLowerCase();
    let bestAgent: AgentType = "chat";
    let highestScore = 0;

    for (const rule of CLASSIFIER_RULES) {
      let score = 0;
      for (const keyword of rule.keywords) {
        if (lowerText.includes(keyword)) {
          score += rule.weight;
        }
      }
      
      if (score > highestScore) {
        highestScore = score;
        bestAgent = rule.agent;
      }
    }

    // Only classify if we have a meaningful score
    if (highestScore < 1) {
      return "chat";
    }

    return bestAgent;
  }, []);

  return { classifyQuery };
};
