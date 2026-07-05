import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';

export default function App(){
  return (
    <>
      <Header />
      <main className="tc-main">
        <div className="tc-container tc-layout">
          <Sidebar />
          <section className="tc-content">
            <h2>Welcome to the Training Center</h2>
            <p>Choose a course to get started.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

 function Header() {
  return (
    <header className="tc-header">
      <div className="tc-container">
        <div className="tc-brand">
          <h1 className="tc-logo">Training Center</h1>
          <div className="tc-tagline">Tuition & Skill Development</div>
        </div>

        <nav className="tc-nav">
          <a href="#">Home</a>
          <a href="#">Courses</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>

        <div className="tc-cta">
          <a className="tc-enroll" href="#">Enroll Now</a>
        </div>
      </div>
    </header>
  );
}


 function Footer(){
  return (
    <footer className="tc-footer">
      <div className="tc-container">
        <div className="tc-col">
          <h4>About</h4>
          <p>Practical tuition and skill-building courses for all ages.</p>
        </div>

        <div className="tc-col">
          <h4>Quick Links</h4>
          <nav>
            <a href="#">Courses</a><br/>
            <a href="#">Schedule</a><br/>
            <a href="#">Pricing</a>
          </nav>
        </div>

        <div className="tc-col">
          <h4>Contact</h4>
          <div>email@trainingcenter.example</div>
          <div>+1 (555) 123-4567</div>
        </div>
      </div>

      <div className="tc-bottom">
        <div className="tc-container">
          <small>© {new Date().getFullYear()} Training Center. All rights reserved.</small>
          <div className="tc-social">
            <a href="#">Twitter</a>
            <a href="#">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}



function Sidebar(){
  return (
    <aside className="tc-sidebar">
      <h3 className="tc-sidebar-title">Subjects</h3>
      <ul className="tc-subjects">
        <li className="active"><a href="#">Mathematics</a></li>
        <li><a href="#">Physics</a></li>
        <li><a href="#">Chemistry</a></li>
        <li><a href="#">Biology</a></li>
        <li><a href="#">Computer Science</a></li>
        <li><a href="#">English</a></li>
      </ul>
    </aside>
  )
}