export interface PersonProfile {
  name: string;
  photo: string;
  category: string;
  designation: string;
  organization: string;
  bio?: string;
  linkedin?: string;
  featured?: boolean;
}

// Add confirmed profiles with root-relative photos: name, photo, category, designation, organization, bio, optional linkedin, featured.
export const SKYVEX_PEOPLE: PersonProfile[] = [];
