export type AIProvider = {
  id: string;
  name: string;
  status: "Active" | "Inactive";
  models: number;
};

export type AIModel = {
  id: string;
  name: string;
  provider: string;
  status: "Active" | "Inactive";
  type: "Text" | "Image" | "Embedding";
};

export type AIFeature = {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
};

export type AILog = {
  id: string;
  feature: string;
  provider: string;
  model: string;
  status: "Success" | "Failed";
  tokens: number;
  date: string;
};