import type { PersonProfile } from "@/data/people";

interface PeopleCardProps {
  profile: PersonProfile;
  includeBio?: boolean;
}

export function PeopleCard({ profile, includeBio = false }: PeopleCardProps) {
  const photoSrc = profile.photo.startsWith("/")
    ? profile.photo
    : `/${profile.photo}`;

  return (
    <article className="people-card">
      <div className="people-card-photo">
        <img src={photoSrc} alt={profile.name} loading="lazy" />
      </div>
      <div className="people-card-details">
        <p className="people-category">{profile.category}</p>
        <h3>{profile.name}</h3>
        <p className="people-designation">{profile.designation}</p>
        <p className="people-organization">{profile.organization}</p>
        {includeBio && profile.bio ? (
          <p className="people-bio">{profile.bio}</p>
        ) : null}
        {profile.linkedin ? (
          <a
            className="people-linkedin"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${profile.name} on LinkedIn`}
          >
            LinkedIn ↗
          </a>
        ) : null}
      </div>
    </article>
  );
}
