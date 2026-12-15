import '../../App.css'
import './AboutMe.css'
import catsPhoto from '../../img/Luno.JPG'

function AboutMe() {
  return (
    <main className="about">
      <section className="about-card">
        <img className="about-photo" src={catsPhoto} alt="Luna and Uno, the cats behind LuNo" />
        <div className="about-text">
          <p className="luno-eyebrow">About Me</p>
          <h1>Hi, I'm Natcha!</h1>
          <p className="about-lead">I'm a Computer Science student at Portland State University.</p>
          <p>
            LuNo is my personal project inspired by my two cats, <strong>Luna</strong> and <strong>Uno</strong>.
            I created it as a little space to bring productivity, everyday routines, and things I love
            together while improving my skills as a developer.
          </p>
        </div>
      </section>
    </main>
  );
}

export default AboutMe
