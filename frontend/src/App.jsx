const skills = ['React', 'Docker', 'Docker Compose', 'GitHub Actions', 'Terraform', 'Oracle Cloud'];

const stages = [
  { number: '01', title: 'Código', description: 'Desarrollo en la rama dev y revisión antes de unir a main.' },
  { number: '02', title: 'Pruebas', description: 'GitHub Actions ejecuta una prueba automática y compila React.' },
  { number: '03', title: 'Imagen', description: 'Docker construye la aplicación y publica la imagen en Docker Hub.' },
  { number: '04', title: 'Despliegue', description: 'Docker Compose actualiza el contenedor en una VM de Oracle Cloud.' },
];

export default function App() {
  return (
    <main>
      <header className="nav wrap">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          <span className="brand-mark">S</span>
          <span>Sebastián Soto</span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#proceso">Proceso</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section className="hero wrap" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="dot" /> PORTAFOLIO CLOUD · OCI</div>
          <h1>De una idea a la nube, <em>paso a paso.</em></h1>
          <p className="intro">
            Soy Andrés Sebastián Soto Astete. Esta página en React demuestra un flujo de
            integración y despliegue continuo con GitHub Actions, Docker Hub y Oracle Cloud.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#proceso">Ver el proceso <span aria-hidden="true">↗</span></a>
            <a className="button secondary" href="https://github.com/sebastiansoto1407" target="_blank" rel="noreferrer">Mi GitHub</a>
          </div>
        </div>
        <div className="hero-art" aria-label="Ilustración de despliegue en la nube" role="img">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="cloud-card">
            <span className="cloud-symbol" aria-hidden="true">☁</span>
            <strong>OCI</strong>
            <span>Aplicación en producción</span>
            <div className="online"><span className="dot" /> En línea</div>
          </div>
          <div className="floating-tag tag-top">React + Vite</div>
          <div className="floating-tag tag-bottom">Docker Compose</div>
        </div>
      </section>

      <section className="about" id="sobre-mi">
        <div className="wrap about-grid">
          <div>
            <div className="section-label">01 / SOBRE EL PROYECTO</div>
            <h2>Un portafolio que también explica cómo se publica.</h2>
          </div>
          <div>
            <p>El objetivo es llevar una aplicación real desde el código fuente hasta una máquina virtual en Oracle Cloud, con pruebas y publicación automática de la imagen.</p>
            <div className="chips" aria-label="Tecnologías utilizadas">
              {skills.map((skill) => <span className="chip" key={skill}>{skill}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="process wrap" id="proceso">
        <div className="section-label">02 / PIPELINE</div>
        <div className="section-heading">
          <h2>Del push a producción.</h2>
          <p>Cada cambio pasa por una secuencia verificable.</p>
        </div>
        <div className="stage-grid">
          {stages.map((stage) => (
            <article className="stage" key={stage.number}>
              <span className="stage-number">{stage.number}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer id="contacto">
        <div className="wrap footer-inner">
          <div>
            <div className="section-label">03 / CONTACTO</div>
            <h2>Sigamos construyendo.</h2>
            <a href="mailto:saa3006033@est.univalle.edu">saa3006033@est.univalle.edu <span aria-hidden="true">↗</span></a>
          </div>
          <span>© {new Date().getFullYear()} Sebastián Soto · React en OCI</span>
        </div>
      </footer>
    </main>
  );
}
