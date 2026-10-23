
import { Component } from "react";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

class Gallery extends Component {
  render() {
    return (
      <>
        <header className="site-header">
          <Header />
          <Navigation />
        </header>

        <main className="page">
          <h2 className="page-title">Galleri</h2>

          <h3>Dagens hundbild</h3>
          <img
            id="randomDog"
            src="/img/samojed1.jpg"
            alt="En samojedhund"
            width="300"
          />

          <div className="gallery">
            <video className="gallery-video" controls>
              <source
                src="/img/hundvideo.mp4"
                type="video/mp4"
              />
              Din webbläsare stödjer inte videon.
            </video>

            <div className="gallery-item">
              <img src="/img/samojed1.jpg" alt="Samojedhund" />
              <div className="image-info">
                <h3>Samojedhund</h3>
                <p>En glad samojed ute i naturen.</p>
              </div>
            </div>

            <div className="gallery-item">
              <img src="/img/samojed2.webp" alt="Samojedhund" />
              <div className="image-info">
                <h3>Samojedhund</h3>
                <p>Samojed hunden Kalle 2014.</p>
              </div>
            </div>

            <div className="gallery-item">
              <img src="/img/samojed3.jpg" alt="Samojedhund" />
              <div className="image-info">
                <h3>Samojedhund</h3>
                <p>Samojed hunden Hugo 2020.</p>
              </div>
            </div>

            <div className="gallery-item">
              <img src="/img/samojed4.webp" alt="Samojedhund" />
              <div className="image-info">
                <h3>Samojedhund</h3>
                <p>En gullig samojed valp.</p>
              </div>
            </div>

            <div className="gallery-item">
              <img src="/img/samojed5.jpg" alt="Samojedhund" />
              <div className="image-info">
                <h3>Samojedhund</h3>
                <p>Två samojedhundar som leker.</p>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </>
    );
  }
}

export default Gallery;
