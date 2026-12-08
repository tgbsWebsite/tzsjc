import { Atom, BookOpen, CheckCircle2, Crosshair, FlaskConical, GraduationCap, Library, MapPin, Phone, Trophy } from "lucide-react";
import "./About.css";

const pillars = [
  [GraduationCap, "Academic", "Excellence"],
  [FlaskConical, "Advanced", "Laboratories"],
  [BookOpen, "Modern", "Library"],
  [Trophy, "Sports", "Facilities"],
];

export default function About() {
  return <main className="about-page" id="institute">
    <section className="about-hero"><div className="about-hero__shade"/><div className="about-wrap about-hero__content"><h1>About Us</h1><p>Home <span>/</span> About Us</p></div></section>
    <section className="about-wrap about-intro"><div className="about-intro__copy"><p className="about-kicker">THAKUR ZAGDU SINGH JUNIOR COLLEGE (TZSJC)</p><p className="about-of">of</p><h2>SCIENCE, COMMERCE &amp; ARTS</h2><div className="about-rule"/><h3>About the Institute</h3><p>Thakur Zagdu Singh Junior College (TZSJC) is committed to delivering a high-quality education in the fields of Science, Commerce &amp; Arts. By blending strong academics with vibrant co-curricular and extracurricular activities, we nurture well-rounded individuals with societal, national, and global responsibilities with competence and confidence.</p><p>The campus is well equipped with modern infrastructure for advanced learning. Academic facilities include ICT-enabled classrooms and specialized, well-equipped laboratories for Physics, Chemistry, Biology, Computer Science, Information Technology, Electronics, and Language Studies.</p><p>Additionally, students will benefit from a Wi-Fi-enabled environment, a spacious auditorium, a dedicated seminar hall, and a well-stocked library with an expansive reading collection. Sports facilities like Badminton, Table Tennis, and Carrom are available, along with outdoor facilities for Cricket, Football, Basketball, Athletics and Swimming.</p><p>Above all, TZSJC is dedicated to creating a supportive, student-first environment where academic excellence, practical skill-building, and innovation come together to spark meaningful learning and create a well-groomed citizen of our country.</p></div><div className="about-intro__photos"><div className="about-intro__block about-intro__block--top"/><img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=85" alt="Students learning together in college"/><img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=85" alt="Student studying in the library"/><div className="about-intro__block about-intro__block--bottom"/></div></section>
    <section className="about-wrap about-vision"><div className="about-vision__vision"><Crosshair/><div><h2>Vision</h2><p>To cultivate an inclusive, inspiring learning environment where every student is valued, encouraged, and empowered to discover their unique strengths and build a strong foundation for lifelong success.</p></div></div><div className="about-vision__mission"><Atom/><div><h2>Mission</h2><ul><li>To establish a vibrant academic community dedicated to intellectual curiosity.</li><li>To deliver a transformative education that cultivates critical thinkers, compassionate leaders, and lifelong learners.</li><li>To develop students’ potential and advance interdisciplinary learning to address complex societal and global problems.</li></ul></div></div></section>
    <section className="about-wrap about-pillars">{pillars.map(([Icon,a,b])=><article key={a}><Icon/><h3>{a}<br/>{b}</h3></article>)}</section>
  </main>;
}
