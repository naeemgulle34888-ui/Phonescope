
"use client";

import { useState } from "react";

export default function Home() {
  const [language, setLanguage] = useState("EN");
  const [country, setCountry] = useState("Pakistan");
  const [search, setSearch] = useState("");

  const urdu = language === "UR";

  return (
    <main className="main">
      <nav className="navbar">
        <a className="logo" href="#">
          <span className="logoIcon">P</span>
          Phone<span>Scope</span>
        </a>

        <div className="navRight">
          <button
            className="lang"
            onClick={() =>
              setLanguage(urdu ? "EN" : "UR")
            }
          >
            {language === "EN" ? "اردو" : "English"}
          </button>
          <span className="global">🌐 Global</span>
        </div>
      </nav>

      <section className="hero">
        <div className="tag">
          <span className="liveDot"></span>
          GLOBAL MOBILE INTELLIGENCE
        </div>

        <h1>
          {urdu ? (
            <>اپنے پسندیدہ موبائل کی <span>قیمت تلاش کریں</span></>
          ) : (
            <>Find Your Next <span>Smartphone.</span></>
          )}
        </h1>

        <p className="subtitle">
          {urdu
            ? "دنیا بھر میں موبائل کی قیمتیں اور مکمل معلومات تلاش کریں۔"
            : "Discover smartphone prices, specifications and information worldwide."}
        </p>

        <div className="searchBox">
          <span className="searchIcon">⌕</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              urdu
                ? "موبائل کا نام لکھیں..."
                : "Search phone model (e.g. iPhone 17 Pro)"
            }
          />
        </div>

        <div className="searchOptions">
          <div className="countryBox">
            <span>📍</span>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              <option>Pakistan</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>India</option>
              <option>UAE</option>
              <option>Saudi Arabia</option>
            </select>
          </div>

          <button
            className="searchButton"
            onClick={() =>
              alert(
                search.trim()
                  ? "Search Engine will be connected in the next development phase."
                  : "Please enter a mobile model."
              )
            }
          >
            {urdu ? "تلاش کریں" : "Search Now"} →
          </button>
        </div>

        <p className="hint">
          {urdu
            ? "مفت سرچ • تازہ قیمت کی تحقیق • مکمل معلومات"
            : "Fresh price research • Detailed specifications • Global coverage"}
        </p>
      </section>

      <section className="features">
        <div className="sectionHeading">
          <span>EXPLORE PHONESCOPE</span>
          <h2>{urdu ? "آپ کیا تلاش کرنا چاہتے ہیں؟" : "Everything About Your Phone"}</h2>
        </div>

        <div className="featureGrid">
          <div className="featureCard">
            <div className="featureIcon">💰</div>
            <h3>{urdu ? "موبائل کی قیمت" : "Mobile Price Checker"}</h3>
            <p>
              {urdu
                ? "مختلف ممالک میں موبائل کی تازہ قیمتیں تلاش کریں۔"
                : "Find current mobile prices across different countries."}
            </p>
            <span className="cardLink">Explore Prices ↗</span>
          </div>

          <div className="featureCard">
            <div className="featureIcon">📱</div>
            <h3>{urdu ? "موبائل کی معلومات" : "Mobile Information"}</h3>
            <p>
              {urdu
                ? "موبائل کی مکمل خصوصیات اور تکنیکی معلومات دیکھیں۔"
                : "Explore complete specifications and technical details."}
            </p>
            <span className="cardLink">Explore Specs ↗</span>
          </div>

          <div className="featureCard">
            <div className="featureIcon">⚖️</div>
            <h3>{urdu ? "موازنہ کریں" : "Compare Phones"}</h3>
            <p>
              {urdu
                ? "دو یا تین موبائلز کا آپس میں موازنہ کریں۔"
                : "Compare two or three smartphones side by side."}
            </p>
            <span className="cardLink">Compare ↗</span>
          </div>
        </div>
      </section>

      <footer>
        <a className="logo" href="#">
          <span className="logoIcon">P</span>
          Phone<span>Scope</span>
        </a>
        <p>Smart Choices. Better Prices.</p>
        <small>© 2026 PhoneScope. All rights reserved.</small>
      </footer>
    </main>
  );
}
