import { useState } from "react";
import { colourways } from "../../content/site";
import { stageBus } from "../gl/stage-bus";

export function ColourwayLab() {
  const [active, setActive] = useState(0);
  const current = colourways[active];

  const pick = (index: number) => {
    setActive(index);
    stageBus.set(index);
  };

  return (
    <section className="section" id="colourways" aria-labelledby="lab-title">
      <div className="container">
        <div className="head">
          <h2 className="h2" id="lab-title">
            Colourway lab
          </h2>
          <p className="lede">
            The four Aegis colourways, running live in WebGL. The glass body is a
            material study, not the production pattern.
          </p>
        </div>

        <div className="lab-grid">
          <div className="lab-copy glass">
            <div>
              <h3 className="lab-h">Aegis, one silhouette, four passes</h3>
              <p className="body-sm" style={{ marginTop: 12 }}>
                This is how a colourway gets decided before anything is cut:
                same body, different light, different read. Four passes on one
                silhouette.
              </p>
            </div>

            <div
              className="lab-swatches"
              role="group"
              aria-label="Aegis colourways"
            >
              {colourways.map((colour, index) => (
                <button
                  type="button"
                  key={colour.name}
                  className="swatch"
                  aria-pressed={active === index}
                  onClick={() => pick(index)}
                >
                  <b style={{ background: colour.hex }} aria-hidden="true" />
                  <span>{colour.name}</span>
                  <span>{colour.note}</span>
                </button>
              ))}
            </div>

            <p className="mono" aria-live="polite">
              Slide selected: {current.name}
            </p>
          </div>

          <div className="vitrine" data-stage="lab">
            <div className="lab-fallback" aria-hidden="true">
              <img
                src="/work/aegis-scarlet.webp"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="vitrine-window" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>

            <div className="vitrine-top">
              <span className="tag">Live material study</span>
              <span className="tag">{current.name}</span>
            </div>

            <div className="vitrine-foot">
              <p className="vitrine-note">
                Real-time transmission glass, rendered in the browser. No video,
                no image swap.
              </p>
              <span className="mono">WebGL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
