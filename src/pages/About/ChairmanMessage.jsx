import LeadershipMessage from "./LeadershipMessage";

export default function ChairmanMessage() {
  return (
    <LeadershipMessage
      id="chairman"
      pageTitle="Chairman's Message"
      eyebrow="CHAIRMAN'S MESSAGE"
      name="Mr.V.K Singh"
      role="Chairman, Thakur Education Group"
      portraitSrc="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=88"
      portraitAlt="Chairman of Thakur Education Group"
      paragraphs={[
        "At Thakur Zagdu Singh Junior College, we believe that education is the foundation for a progressive and responsible society. Our aim is to provide students with a holistic learning environment that nurtures knowledge, character, creativity and a strong sense of social responsibility.",
        "We are committed to academic excellence, modern infrastructure and values-driven education, enabling our students to excel in higher studies and build meaningful careers. I am confident that TZSJC will continue to empower young minds to become confident, compassionate and contributing citizens of our nation.",
      ]}
    />
  );
}