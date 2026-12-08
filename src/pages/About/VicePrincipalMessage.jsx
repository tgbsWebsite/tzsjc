import LeadershipMessage from "./LeadershipMessage";

export default function VicePrincipalMessage() {
  return (
    <LeadershipMessage
      id="vice-principal"
      pageTitle="Vice Principal's Message"
      eyebrow="VICE PRINCIPAL'S MESSAGE"
      name="[Vice Principal Name]"
      role="Vice Principal, Thakur Zagdu Singh Junior College"
      portraitSrc="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=88"
      portraitAlt="Vice Principal of Thakur Zagdu Singh Junior College"
      paragraphs={[
        "At TZSJC, we foster a disciplined yet encouraging academic atmosphere where students feel motivated to ask questions, explore ideas, and strive for consistent growth.",
        "With dedicated mentorship from our teachers and active engagement in campus life, we help students build both strong board results and lasting personal confidence.",
      ]}
    />
  );
}