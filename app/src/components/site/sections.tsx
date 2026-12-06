import {
  ArrowUpRight,
  BehanceLogo,
  InstagramLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";
import {
  capabilities,
  deliverables,
  profile,
  projects,
  roles,
} from "../../content/site";

export function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="hero-poster" aria-hidden="true">
        <img
          src="/poster.webp"
          alt=""
          width={1800}
          height={1018}
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="mono hero-meta rise">
              <em>{profile.name}</em>
              <i aria-hidden="true" />
              <span>Lagos, Nigeria</span>
            </p>
            <h1 className="hero-h1 display rise-2" id="hero-title">
              FKRGOHARD
            </h1>
            <p className="hero-sub rise-3">
              <strong>Fashion product designer and 3D visualiser.</strong> Digital
              garments, campaign CGI, identity and storefronts.
            </p>
            <div className="hero-ctas rise-4">
              <a className="cta-rule" href="#work">
                See the work
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </a>
              <a className="btn-glass" href="#contact">
                Start a project
              </a>
            </div>
          </div>
        </div>

        <div className="hero-foot">
          <dl>
            <div>
              <dt className="mono">Based</dt>
              <dd>Lagos, Nigeria</dd>
            </div>
            <div>
              <dt className="mono">Tools</dt>
              <dd>CLO3D and Blender</dd>
            </div>
            <div>
              <dt className="mono">Working since</dt>
              <dd>2020</dd>
            </div>
          </dl>
          <p className="mono" aria-hidden="true">
            Drag the pointer. The form turns.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Capabilities() {
  return (
    <section className="section" id="capabilities" aria-labelledby="capabilities-title">
      <div className="container">
        <div className="head">
          <h2 className="h2" id="capabilities-title">
            One hand on the garment, one on the render.
          </h2>
          <p className="lede">
            Most fashion labels meet a 3D artist after the product is finished.
            I work earlier: the product, the picture of it and the place it is
            sold come out of the same build.
          </p>
        </div>

        <div className="mosaic">
          {capabilities.map((cap) => (
            <article className={`cap glass cap--${cap.size}`} key={cap.title}>
              <div className="cap-media">
                <img
                  src={cap.image}
                  alt={cap.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="cap-index">
                <i aria-hidden="true" />
                {cap.index}
              </p>
              <h3>{cap.title}</h3>
              <p className="cap-body">{cap.body}</p>
            </article>
          ))}

          <article className="cap glass cap--full">
            <p className="cap-index">
              <i aria-hidden="true" />
              03
            </p>
            <div>
              <h3>From logo to checkout</h3>
              <p className="cap-body">
                Brand identity first, then the storefront that carries it.
              </p>
            </div>
            <ul className="cap-list">
              <li>Mark and type system</li>
              <li>Collection and lookbook language</li>
              <li>Product pages and colourway selectors</li>
              <li>Drop pages built to load on a phone</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="head">
          <h2 className="h2" id="work-title">
            Selected work
          </h2>
          <p className="lede">
            Garments, footwear and campaign frames made between 2024 and 2026.
            Each piece opens on the original post.
          </p>
        </div>

        <div className="work-grid">
          {projects.map((project) => (
            <a
              className={`card glass card--${project.span === "wide" ? "7" : project.span === "narrow" ? "5" : "4"}`}
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title}, ${project.kicker}. Opens the original post on Instagram.`}
            >
              <div className="card-media">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="card-meta">
                <div>
                  <div className="card-title">{project.title}</div>
                  <div className="card-kicker">{project.kicker}</div>
                </div>
                <span className="card-year">{project.year}</span>
              </div>
              <span className="card-arrow" aria-hidden="true">
                <ArrowUpRight size={13} weight="bold" />
              </span>
            </a>
          ))}
        </div>

        <div className="work-foot">
          <p className="body-sm">
            More process, sketches and unreleased pieces go up on Instagram
            first.
          </p>
          <a
            className="cta-rule"
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            @fkrgohard on Instagram
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Identity() {
  return (
    <section className="section" id="identity" aria-labelledby="identity-title">
      <div className="container">
        <div className="identity-grid">
          <div>
            <h2 className="h2" id="identity-title">
              Identity, then storefront
            </h2>
            <p className="lede" style={{ marginTop: 18, marginBottom: 28 }}>
              A label can have the best product in Lagos and still lose the sale
              on a bad product page. I build both ends.
            </p>

            <div className="roles" role="list">
              {deliverables.map((item) => (
                <article className="deliverable" key={item.n} role="listitem">
                  <span className="n">{item.n}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="plates">
            <figure className="plate glass">
              <div className="plate-media">
                <img
                  src="/work/bov-jersey.webp"
                  alt="Flat product mockup of a black football-style jersey with a red cross stripe, BOV chest marks and a Boys on Vibe badge"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <span className="mono">Boys on Vibe, jersey flat</span>
                <span className="mono">Product page asset</span>
              </figcaption>
            </figure>
            <figure className="plate glass">
              <div className="plate-media">
                <img
                  src="/work/bov-lookbook.webp"
                  alt="Four models photographed in Boys on Vibe tracksuits and caps around a light blue sports car in Abuja"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <span className="mono">Boys on Vibe, lookbook</span>
                <span className="mono">Abuja</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section" id="studio" aria-labelledby="studio-title">
      <div className="container">
        <div className="about-grid">
          <div>
            <h2 className="sr-only" id="studio-title">
              About
            </h2>
            <p className="statement">
              I design the garment, then I build the picture that sells it.{" "}
              <em>Same file, same colourway, same brand.</em>
            </p>
            <p className="body-sm" style={{ marginTop: 24 }}>
              Dza al Fikar Abdualazizu, working as FKRGOHARD. Five years across
              digital fashion, CGI and brand design: Lagos labels, a Berlin
              studio, one record label. CLO3D for the garment, Blender for
              everything the camera sees.
            </p>
            <ul className="tools">
              <li>CLO3D</li>
              <li>Blender</li>
              <li>Mixamo</li>
              <li>Digital garments</li>
              <li>Campaign CGI</li>
            </ul>
          </div>

          <div>
            <div className="roles" role="list" aria-label="Experience">
              {roles.map((role) => (
                <div className="role" key={role.company} role="listitem">
                  <h3>{role.company}</h3>
                  <span className="place">
                    {role.place} · {role.years}
                  </span>
                  <p>{role.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-plate glass">
          <div className="contact-grid">
            <div>
              <h2 className="h2" id="contact-title">
                Tell me what you are making.
              </h2>
              <p className="lede" style={{ marginTop: 16 }}>
                One product or a whole season. Send the brief, the mood and the
                deadline, and I will tell you what the render needs.
              </p>
              <a className="contact-mail" href={`mailto:${profile.email}`}>
                {profile.email}
                <ArrowUpRight size={26} weight="bold" aria-hidden="true" />
              </a>

              <div className="socials">
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramLogo size={15} weight="bold" aria-hidden="true" />
                  Instagram
                </a>
                <a
                  href={profile.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BehanceLogo size={15} weight="bold" aria-hidden="true" />
                  Behance
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedinLogo size={15} weight="bold" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={profile.closet}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CLO-SET
                </a>
              </div>
            </div>

            <div className="contact-side">
              <p className="avail">
                <i aria-hidden="true" />
                Open for freelance and full time
              </p>
              <div>
                <p className="mono" style={{ marginBottom: 8 }}>
                  What to send
                </p>
                <p className="body-sm">
                  The brief, the mood and the deadline. Short briefs get a
                  straight answer on scope and timing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
