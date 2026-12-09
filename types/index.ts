export interface NavItem {

  href: string;

  label: string;

}
 
export {};

declare global {

  interface CustomJwtSessionClaims {

    metadata?: {

      role?: "recruiter" | "job_seeker";

      onboardingComplete?: boolean;

    };

  }

}
 