import LeadershipMessage from "./LeadershipMessage";

export default function PrincipalMessage() {
  return (
    <LeadershipMessage
      id="principal"
      pageTitle="Principal's Message"
      eyebrow="PRINCIPAL'S MESSAGE"
      name="[Principal Name]"
      role="Principal, Thakur Zagdu Singh Junior College"
      portraitSrc="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=88"
      portraitAlt="Principal of Thakur Zagdu Singh Junior College"
      paragraphs={[
        "Welcome to Thakur Zagdu Singh Junior College. The junior college years are a crucial bridge between school and higher education, and our faculty is committed to guiding every student with clarity, care, and academic rigour.",
        "Through our Science, Commerce, and Arts programmes alongside vibrant co-curricular activities, we strive to help each learner discover their strengths and achieve their highest potential.",
      ]}
    />
  );
}