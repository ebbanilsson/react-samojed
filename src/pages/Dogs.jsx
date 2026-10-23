
import { Component } from "react";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

class Dogs extends Component {
  render() {
    return (
      <>
        <header className="site-header">
          <Header />
          <Navigation />
        </header>

        <main className="page">

          <h2 className="page-title">
            PdP SUCH Zyklonens Ragamuffin Man "Ragge"
          </h2>

          <img
            className="dog-profile-image"
            src="/img/samojed1.jpg"
            alt="Samojeden Ragge"
          />

          <div className="dog-info">

            <div className="dog-facts">
              <p>Född: 1995-09-17</p>
              <p>HD: UA</p>
              <p>AD: UA</p>
              <p>Ögon: UA</p>
            </div>

            <ul className="dog-merits">
              <li>Svensk Utställnings Champion</li>
              <li>Svensk &amp; Skandinavisk Champion</li>
              <li>
                SamojedringsChampion Med Drag &amp; Lydnadsmerit
              </li>
            </ul>

          </div>

          <p className="dog-description">
            Ragge är en samojed med stor glädje och energi.
            Han har deltagit i flera utställningar och
            aktiviteter och har blivit en uppskattad del av
            kenneln.

            Ragge är en glad och ståtlig samojed med ett
            vänligt temperament och mycket personlighet.
            Han tycker om att vara nära människor och
            deltar gärna i olika aktiviteter tillsammans
            med familjen. Med sin tjocka vita päls och sitt
            klassiska samojedutseende drar han ofta till
            sig uppmärksamhet.

            Han är både aktiv och nyfiken och uppskattar
            promenader, träning och att få använda både
            kropp och huvud. Ragge har också deltagit i
            utställningar och andra aktiviteter där hans
            fina exteriör och trevliga sätt har kommit väl
            till sin rätt. Trots sin energi är han också
            en social hund som gärna kopplar av tillsammans
            med familjen.
          </p>

          <h3>Fakta om Ragge</h3>

          <table className="dog-table">
            <tbody>
              <tr>
                <th>Egenskap</th>
                <th>Information</th>
              </tr>
              <tr>
                <td>Ras</td>
                <td>Samojed</td>
              </tr>
              <tr>
                <td>Född</td>
                <td>1995-09-17</td>
              </tr>
              <tr>
                <td>HD</td>
                <td>UA</td>
              </tr>
              <tr>
                <td>AD</td>
                <td>UA</td>
              </tr>
            </tbody>
          </table>

          <p>
            Läs mer om samojedhund hos{" "}
            <a
              href="https://www.skk.se/hundraser/samojedhund/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Svenska Kennelklubben
            </a>.
          </p>

        </main>

        <Footer />
      </>
    );
  }
}

export default Dogs;
