import Reveal from "../components/Reveal";

const INFO_ITEMS = [
  { icon: "fas fa-user-graduate", title: "Formación", value: "Ingeniería de Sistemas" },
  { icon: "fas fa-code", title: "Especialidad", value: "Desarrollo web full stack" },
  { icon: "fas fa-shield-halved", title: "Interés", value: "Seguridad Informática" },
  { icon: "fas fa-lightbulb", title: "Aprendizaje", value: "Constante y autodidacta" },
];

export default function About() {
  return (
    <section id="sobre-mi">
      <div className="container">
        <div className="about-grid">
          <Reveal className="about-text">
            <span className="section-tag">Sobre mí</span>

            <h2>Desarrollador web full stack</h2>

            <p>
              Estudio Ingeniería de Sistemas y desarrollo aplicaciones web. Me gusta
              trabajar en todo el proceso, desde diseñar una pantalla hasta definir cómo se
              guardan los datos y quién puede consultarlos.
            </p>

            <p>
              En TRAZO usé Next.js y Supabase para que cada persona pueda seguir una obra
              desde su rol. El equipo registra avances con fotos, el administrador revisa las
              entregas y el cliente consulta el progreso.
            </p>

            <p>
              En AlertBxt, mi proyecto de grado, trabajé con Angular, Node.js y MySQL para
              facilitar la comunicación entre residentes y administradores de conjuntos
              residenciales. Me interesa especialmente la seguridad de estas aplicaciones,
              desde la autenticación hasta los permisos de cada usuario.
            </p>
          </Reveal>

          <Reveal className="about-card" delay={0.15}>
            {INFO_ITEMS.map((item) => (
              <div className="info-item" key={item.title}>
                <i className={item.icon}></i>

                <div>
                  <h4>{item.title}</h4>
                  <span>{item.value}</span>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
