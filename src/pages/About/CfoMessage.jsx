import LeadershipMessage from "./LeadershipMessage";

export default function CfoMessage() {
  return (
    <LeadershipMessage
      id="cfo"
      pageTitle="CFO's Message"
      eyebrow="CFO'S MESSAGE"
      name="[CFO Name]"
      role="Chief Financial Officer, Thakur Education Group"
      portraitSrc="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=88"
      portraitAlt="CFO of Thakur Education Group"
      paragraphs={[
        "Sustained institutional excellence relies on thoughtful planning and continuous investment in student-centric infrastructure, modern laboratories, and digital learning resources.",
        "At TZSJC, every resource is aligned toward creating a safe, inspiring, and high-value educational environment for our students and their families.",
      ]}
    />
  );
}