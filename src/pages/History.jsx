
import { Component } from "react";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

class History extends Component {
  constructor(props) {
    super(props);

    this.state = {
      showFacts: true
    };
  }

  toggleFacts = () => {
    this.setState((previousState) => ({
      showFacts: !previousState.showFacts
    }));
  };

  render() {
    return (
      <>
        <header className="site-header">
          <Header />
          <Navigation />
        </header>

        <main className="page history-page">
          <h2 className="page-title">Historik</h2>

          <section className="history-top">
            <div className="history-text">
              <h3>Samojedhunden</h3>
              <p>
                Samojedhunden härstammar från ett nomadfolk i
                Sibirien och är en av världens äldsta hundraser.
                Den användes ursprungligen av samojederna för
                draghundsarbete, jakt och vallning, men också som
                värmande sällskap. Samojedens historia är starkt
                kopplad till livet i de arktiska områdena i norra
                Ryssland och Sibirien. Där levde hundarna nära
                människor och hade många olika uppgifter i
                vardagen. De kunde användas för att dra slädar
                över långa sträckor, vakta och hjälpa till med
                renhjordar samt följa med på jakt. Hundarnas
                styrka och uthållighet gjorde dem särskilt
                värdefulla i ett klimat där vintrarna var långa
                och mycket kalla.
              </p>

              <h3>Ursprung</h3>
              <p>
                Samojedhunden har fått sitt namn från samojederna,
                vilket är ett nomadfolk som levde i Sibirien.
                Hundarna användes under lång tid som arbetshundar
                och hjälpte människorna i det kalla klimatet.
                När samojeden senare började spridas till andra
                delar av världen blev den uppskattad både för
                sitt utseende och sina bruksegenskaper. Rasen
                behöll sin styrka, uthållighet och arbetsvilja,
                men blev samtidigt en populär familjehund.
                Samojedens täta päls, upprättstående öron och
                karakteristiska leende är idag några av rasens
                mest igenkännbara kännetecken.

                Trots att samojeden idag ofta hålls som
                sällskapshund finns många av de ursprungliga
                egenskaperna fortfarande kvar. Rasen har
                vanligtvis ett stort behov av motion och mental
                stimulans och trivs ofta bra med aktiviteter
                som drag, vandring och olika former av hundsport.
              </p>
            </div>

            <div className="history-side">
              <img
                className="history-image"
                src="/img/samojed1.jpg"
                alt="Samojed i snö"
              />

              <button
                id="toggleFacts"
                className="pink-button"
                type="button"
                onClick={this.toggleFacts}
                aria-expanded={this.state.showFacts}
                aria-controls="dogFacts"
              >
                Visa / dölj hundfakta
              </button>

              {this.state.showFacts && (
                <div className="facts-box" id="dogFacts">
                  <h3>Fakta:</h3>

                  <p>
                    <strong>Ursprung:</strong> Sibirien
                  </p>

                  <p>
                    <strong>Typiska uppgifter:</strong> Drag, jakt,
                    vallning
                  </p>

                  <p><strong>Vikt:</strong></p>

                  <ul>
                    <li>Hanar 19–35 kg</li>
                    <li>Tikar 17–28 kg</li>
                  </ul>

                  <p>
                    <strong>Temperament:</strong> Stabil, social
                  </p>
                </div>
              )}
            </div>
          </section>

          <section className="history-bottom">
            <div className="history-images">
              <img
                src="/img/samojed2.webp"
                alt="Samojed i snö"
              />

              <img
                src="/img/samojed3.jpg"
                alt="Samojed i skog"
              />
            </div>

            <div className="history-long-text">
              <p>
                Jakten var på allt från ripa till björn, och
                blev dessutom använd som vallhund när ren samt
                som dragdjur. Ett så brett användningsområde
                kräver ett mycket stabilt temperament.
                Samojedhunden har en lång historia som arbetande
                hund i mycket krävande klimat. De användes inte
                bara för att dra slädar och vakta renar, utan
                även som jakthundar och som värmande sällskap
                under kalla nätter. Det nära samarbetet med
                människor bidrog till att rasen utvecklade
                ett socialt och vänligt temperament.
              </p>

              <p>
                Samojeden anses ha ett mycket gott temperament
                och är känd för att vara social, intelligent
                och arbetsvillig. Rasen har under lång tid
                använts både som sällskapshund och arbetande
                hund.
              </p>

              <p>
                Hundarna blev värdesatta efter sina
                bruksegenskaper och inte efter färg, ögonfärg
                eller andra mindre viktiga egenskaper.
              </p>

              <div className="traits-section">
                <h3>Samojedens egenskaper</h3>

                <ul>
                  <li>Social</li>
                  <li>Aktiv</li>
                  <li>Intelligent</li>
                  <li>Arbetsvillig</li>
                  <li>Gullig</li>
                  <li>Hårig</li>
                </ul>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </>
    );
  }
}

export default History;
