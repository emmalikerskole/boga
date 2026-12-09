import "./Home.css";
import CornerText from "./components/CornerText";
import CouplePortrait from "./components/CouplePortrait";
import boga2 from "./assets/boga2.png";

export default function Home() {
  return (
    <div className="home">
      {/* Page 1 */}
      <section className="snap-page home-main">
        <CornerText position="top-left" lines={["Vi skal gifte oss!", ""]} />
        <CornerText position="top-right" lines={["Oslo"]} />

        <CouplePortrait photo={boga2} nameTop="Betina" nameBottom="Ali" />

        <CornerText position="bottom-left" lines={["22. og 23. oktober,", "2027"]} />
        <CornerText position="bottom-right" lines={["Formell invitasjon", "kommer"]} />
      </section>

      {/* Page 2 */}
      <section className="snap-page page-two">
        <div className="split">
          <div className="split-left">
            <h2 className="split-word">Program</h2>
          </div>

          <ul className="split-list">
            <li>
              <span className="split-label">Fredag 22. oktober</span>
              <span className="split-text">Shadi - Pakistansk bryllupsfest,</span>
              <span className="split-text">Grønsand Gjestegård </span>
              <span className="split-text">Grønsandveien 9, Sætre </span>
            </li>
            <li>
              <span className="split-label">Lørdag 23. oktober</span>
              <span className="split-text">Middag & fest,</span>
              <span className="split-text">Gamlebyen Mat & Drikke</span>
              <span className="split-text">St. Halvards gate 33, Oslo</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Page 3 */}
      <section className="snap-page page-three">
        <h2>Praktisk info</h2>
        <p>Mer informasjon kommer.</p>
      </section>
    </div>
  );
}