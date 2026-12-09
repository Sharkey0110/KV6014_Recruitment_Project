import { NavItem } from "@/types";

export const navByRole: Record<string, NavItem[]> = {
  job_seeker: [
    { href: "/jobs", label: "Job Search"},
    { href: "/profile", label: "Profile" },
    { href: "/inbox", label: "Inbox" },
  ],
  recruiter: [
    { href: "/", label: "Home" },
    { href: "/candidates", label: "Candidates" },
    { href: "/jobs/create", label: "Create Job" },
  ],
};