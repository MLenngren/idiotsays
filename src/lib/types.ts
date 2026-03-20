export type SubmissionType = "story" | "image" | "link" | "tool_idea";
export type SubmissionStatus = "pending" | "approved" | "rejected";

export type Submission = {
  id: string;
  user_id: string;
  type: SubmissionType;
  title: string;
  content: string | null;
  url: string | null;
  image_url: string | null;
  status: SubmissionStatus;
  created_at: string;
};
