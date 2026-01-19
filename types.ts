
export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Review {
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ProjectBrief {
  type: string;
  details: string;
  estimatedTimeline?: string;
  professionalAdvice?: string;
  suggestedChecklist?: string[];
}
