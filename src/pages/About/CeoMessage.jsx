import LeadershipMessage from "./LeadershipMessage";

export default function CeoMessage() {
  return (
    <LeadershipMessage
      id="ceo"
      pageTitle="CEO's Message"
      eyebrow="CEO'S MESSAGE"
      name="[CEO Name]"
      role="Chief Executive Officer, Thakur Education Group"
      portraitSrc="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=88"
      portraitAlt="CEO of Thakur Education Group"
      paragraphs={[
        "Education today must go beyond textbooks to build analytical thinking, adaptability, and real-world readiness. At TZSJC, we continuously evolve our academic practices and campus facilities to meet the aspirations of young learners.",
        "We remain focused on delivering quality education and mentorship that prepares students to excel in competitive academics and future careers.",
      ]}
    />
  );
}