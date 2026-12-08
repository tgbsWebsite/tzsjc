import LeadershipMessage from "./LeadershipMessage";

export default function TrusteeMessage() {
  return (
    <LeadershipMessage
      id="trustee"
      pageTitle="Trustee's Message"
      eyebrow="TRUSTEE'S MESSAGE"
      name="[Trustee Name]"
      role="Trustee, Thakur Education Group"
      portraitSrc="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=88"
      portraitAlt="Trustee of Thakur Education Group"
      paragraphs={[
        "At Thakur Zagdu Singh Junior College, we are dedicated to shaping well-rounded learners through strong academic foundations, ethical values, and a supportive campus culture.",
        "Our vision is to equip every student with the confidence, discipline, and curiosity needed to succeed in higher education and contribute positively to society.",
      ]}
    />
  );
}