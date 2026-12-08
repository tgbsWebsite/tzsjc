import {
  ArrowUpRight, Atom, BadgeInfo, Beaker, BookOpen, CalendarDays,
  Download, FileText, FlaskConical, GraduationCap, Microscope,
  Stethoscope, TestTube2
} from "lucide-react";
import "./Academics.css";
import CourseMarquee from "../../components/common/CourseMarquee";

const Image = ({ src, alt, className }) => <img src={src} alt={alt} className={className} loading="lazy" />;

export default function Science() {
  return (
    <main className="science-page">
      <section className="science-hero" aria-labelledby="science-title">
        <div className="science-hero__shade" />
        <div className="science-wrap science-hero__content">
          <p className="science-crumb">Home <span>/</span> Academics <span>/</span> Science</p>
          <h1 id="science-title">Science</h1>
        </div>
      </section>

      <section className="science-wrap science-programme">
        <div className="science-programme__image" />
        <div className="science-programme__overlay">
          <h2>Science Stream for<br />Std. XI &amp; XII</h2>
          <p>Build a strong foundation in Physics, Chemistry, Mathematics and Biology while developing scientific understanding, analytical thinking and problem-solving skills for future academic and career pathways.</p>
          <a className="science-button science-button--light" href="#enquire">Enquire About Admissions <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <section className="science-wrap science-intro">
        <div className="science-intro__copy">
          <Title>About the Science Programme</Title>
          <p>The Science programme at Thakur Zagdu Singh Junior college of Science, Commerce and Arts 
 nurtures scientific curiosity through classroom learning and practical application. Students develop analytical thinking and problem-solving skills while building a foundation for higher education in science, technology, healthcare and related fields.</p>
          <Image className="science-intro__photo" src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1050&q=82" alt="Students conducting a science experiment" />
        </div>
        <aside className="science-subjects">
          <h2><BookOpen size={22} /> XI Science: Subjects</h2>
          <h3><Atom size={19} /> Core Subjects</h3>
          <ul><li>Physics</li><li>Chemistry</li><li>Mathematics / Sociology / Psychology</li><li>Biology &amp; Economics</li><li>Environmental Education</li><li>Health &amp; Physical Education</li></ul>
          <hr />
          <h3><GraduationCap size={19} /> Languages</h3>
          <ul><li>First Language: English</li><li>Second Language: Hindi / Marathi / Information Technology</li></ul>
          <div className="science-note"><BadgeInfo size={20} /><span><b>Note:</b> Every student studies 8 subjects in each academic year.</span></div>
        </aside>
      </section>

      <section className="science-wrap science-labs">
        <Title>Laboratory Infrastructure</Title>
        <p>Practical learning is an integral part of Science education at Thakur Zagdu Singh Junior college of Science, Commerce and Arts 
. Students engage with scientific concepts through laboratory-based activities, observation and experimentation.</p>
        <div className="science-labs__list"><span><b>1.</b> Physics Laboratory</span><span><b>2.</b> Chemistry Laboratory</span><span><b>3.</b> Biology Laboratory</span><span><b>4.</b> Computer Laboratory</span></div>
        <Image className="science-labs__photo" src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1600&q=82" alt="Science laboratory equipment" />
      </section>

      <section className="science-wrap science-exams">
        <Title>Examination Overview</Title>
        <div className="science-exams__grid">
          <ExamCard standard="Standard XI" total="200" items={["First Unit Test – 25 marks", "Terminal Examination – 50 marks", "Second Unit Test – 25 marks", "Preliminary Examination – 100 marks"]} note="Students must secure a minimum of 35% marks to pass Standard XI." />
          <ExamCard standard="Standard XII" items={["Terminal Examination – 50 marks", "Preliminary Examination – 100 marks", "Maharashtra State Board Examination – 100 marks"]} />
        </div>
      </section>

      <section className="science-calendar">
        <div className="science-wrap science-calendar__grid">
          <div><Title>Academic Calendar &amp; Important Dates</Title><p>The academic calendar provides students and parents with an overview of the academic year's key activities and examination dates.</p><div className="science-calendar__ticks"><span>Commencement of the academic year</span><span>Student orientation and induction</span><span>Practical session schedules</span><span>Unit tests and terminal examinations</span><span>Holidays and vacations</span><span>Parent-teacher meetings</span><span>Preliminary examinations</span><span>Practical examinations</span></div></div>
          <aside className="science-downloads"><h3><CalendarDays size={22} /> Download Academic Calendar</h3><a href="#calendar"><FileText /> Std. XI Academic Calendar 2027–28 (PDF) <Download /></a><a href="#calendar"><FileText /> Std. XII Academic Calendar 2027–28 (PDF) <Download /></a></aside>
        </div>
      </section>

      <section className="science-wrap science-careers">
        <Title>Higher Education &amp; Career Opportunities</Title>
        <p>The Science stream opens pathways to diverse fields of higher education and professional careers. Depending on their subject choices, interests and eligibility, students can explore opportunities across healthcare, engineering, technology, research and design.</p>
        <div className="science-table" role="table"><div className="science-table__head" role="row"><span>Career Pathway</span><span>Relevant Higher Education</span><span>Industry / Work Area</span></div>{[["Doctor", "MBBS", "Medicine and Healthcare", Stethoscope], ["Engineer", "B.E. / B.Tech.", "Engineering and Technology", Atom], ["Software Developer", "B.Sc. IT / B.Sc. Computer Science / B.Tech. Computer Science", "IT and Software Industry", BookOpen], ["Data Scientist / Machine Learning Engineer", "B.Sc. / B.Tech. in Data Science, Computer Science or related fields", "Data Science, AI and Software Industry", Microscope], ["Pharmacist", "B.Pharm. / D.Pharm.", "Pharmaceutical Industry", TestTube2], ["Scientist / Researcher", "B.Sc. followed by M.Sc. / Ph.D.", "Research and Development", FlaskConical]].map(([name, education, area, Icon]) => <div className="science-table__row" role="row" key={name}><span><Icon size={17} /> <b>{name}</b></span><span>{education}</span><span>{area}</span></div>)}</div>
      </section>

      <section id="enquire" className="science-wrap science-journey"><Image src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=82" alt="Student carrying books" /><div><h2>Your <em>Science Journey</em><br />Starts Here.</h2><a className="science-button" href="/admission">Enquire About Admissions <ArrowUpRight size={17} /></a></div></section>
      <CourseMarquee items={[{ id: "science", label: "SCIENCE", variant: "solid" }, { id: "mathematics", label: "MATHEMATICS", variant: "outline" }]} />
    </main>
  );
}

function Title({ children }) { return <h2 className="science-title">{children}</h2>; }
function ExamCard({ standard, items, total, note }) { return <article className="science-exam-card"><h3><FileText /> {standard}</h3><p>Students appear for {standard.endsWith("XI") ? "four examinations during the academic year:" : "two college-level examinations, followed by the Maharashtra State Board Examination:"}</p><ol>{items.map((item) => <li key={item}>{item}</li>)}</ol>{total && <strong className="science-exam-card__total">Total Marks <b>{total}</b></strong>}{note && <div className="science-exam-card__note"><BadgeInfo /> <b>Note:</b> {note}</div>}</article>; }
