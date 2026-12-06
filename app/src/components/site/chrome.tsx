import { useEffect } from "react";
import { clients, profile } from "../../content/site";

/**
 * Pointer specular for every glass surface: writes the cursor position into
 * --mx / --my so the radial highlight in .glass::after tracks the pointer.
 * Pure DOM writes, no React state, skipped entirely under reduced motion.
 */
export function PointerGlass() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const apply = () => {
      frame = 0;
      const event = last;
      if (!event) return;
      const target = event.target as HTMLElement | null;
      const panel = target?.closest?.(".glass") as HTMLElement | null;
      if (!panel) return;
      const rect = panel.getBoundingClientRect();
      panel.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      panel.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      last = event;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

export function Nav() {
  return (
    <header className="nav-wrap">
      <nav className="nav glass" aria-label="Primary">
        <a className="nav-brand" href="#top" aria-label={`${profile.handle}, back to top`}>
          FKR<span>STUDIO</span>
        </a>
        <div className="nav-links">
          <a className="nav-link" href="#work">
            Work
          </a>
          <a className="nav-link nav-link--hide" href="#colourways">
            Colourways
          </a>
          <a className="nav-link" href="#studio">
            Studio
          </a>
          <a className="nav-link" href="#contact">
            Contact
          </a>
        </div>
        <span className="nav-status" title="Open for freelance and full time work">
          <i aria-hidden="true" />
          Open for briefs
        </span>
      </nav>
    </header>
  );
}

export function ClientBand() {
  const row = [...clients, ...clients];
  return (
    <section className="band" aria-label="Brands and studios worked with">
      <div className="band-track">
        {row.map((client, index) => (
          <span className="band-item" key={`${client}-${index}`} aria-hidden={index >= clients.length}>
            {client}
            <i aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-in">
        <span>
          <strong>FKRGOHARD</strong> · {profile.name}
        </span>
        <span>{profile.city}</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
