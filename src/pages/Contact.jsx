
import { Component } from "react";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

class Contact extends Component {
  handleSubmit = (event) => {
    event.preventDefault();
    alert("Formuläret är ett demoformulär och skickar inga meddelanden.");
  };

  render() {
    return (
      <>
        <header className="site-header">
          <Header />
          <Navigation />
        </header>

        <main className="page contact-page">

          <h2 className="page-title">Kontakt</h2>

          <section className="contact-box">
            <div className="contact-item">
              <h3>📍 Adress:</h3>
              <p>Gun & Ingvar</p>
              <p>Gottöra</p>
              <p>762 95 Rimbo Sweden</p>
            </div>

            <div className="contact-item">
              <h3>☎ Tel:</h3>
              <p>08-512 921 18</p>
              <p>070-726 61 84 (Gun)</p>
            </div>

            <div className="contact-item">
              <h3>✉ Email:</h3>
              <p>samojed@samojed.in</p>
            </div>
          </section>

          <img
            className="contact-image"
            src="/img/amojedkontakt.jpg"
            alt="Samojeder tillsammans med sin ägare"
          />

          <section className="contact-form-section">
            <h3>Kontakta oss</h3>

            <form
              className="contact-form"
              onSubmit={this.handleSubmit}
            >
              <label htmlFor="name">Namn:</label>
              <input
                type="text"
                id="name"
                name="name"
              />

              <label htmlFor="email">E-post:</label>
              <input
                type="email"
                id="email"
                name="email"
              />

              <label htmlFor="message">Meddelande:</label>
              <textarea
                id="message"
                name="message"
                rows={5}
              />

              <button type="submit">Skicka</button>
            </form>
          </section>

        </main>

        <Footer />
      </>
    );
  }
}

export default Contact;
