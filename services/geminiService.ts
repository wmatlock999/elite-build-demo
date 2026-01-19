
import { ProjectBrief } from "../types";

export const getProjectAdvice = async (projectDetails: string): Promise<ProjectBrief> => {
  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ projectDetails }),
    });

    if (!response.ok) {
      if (response.status === 503) {
        throw new Error("Service Not Configured");
      }
      throw new Error("Consultation service temporarily unavailable.");
    }

    const data = await response.json();
    return data;
  } catch (e: any) {
    if (e.message === "Service Not Configured") {
      throw e;
    }
    console.error("Failed to get advice", e);
    throw new Error("Consultation service temporarily unavailable.");
  }
};
