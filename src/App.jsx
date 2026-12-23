import { useEffect, useLayoutEffect, useState } from "react";
import {
  Hero,
  Header,
  FirstGame,
  Location,
  FAQ,
  Contact,
  Footer,
} from "./Sections.jsx";
import { Offers } from "./Offers.jsx";
import { Gallery } from "./Gallery.jsx";
import { Field } from "./Field.jsx";
import { QuickBooking, SectionRail } from "./Navigation.jsx";
import { heroMotion } from "./heroMotion.js";
import { sectionMotion } from "./sectionMotion.js";
import { terrainMotion } from "./terrainMotion.js";
import { Banner } from "./Banner.jsx";
import { getAnalyticsCounter, setAnalyticsEnabled } from "./analytics.js";
import { preferenceKey, readPreference, savePreference } from "./cookiePreferences.js";

function Seam({ name }) {
  return (
    <div
      className={`section-seam seam-${name}`}
      aria-hidden="true"
      data-viewport="once"
    />
  );
}

export default function App() {
  const counter = getAnalyticsCounter();
  const [{ accepted, showMap }, setPreference] = useState(() => readPreference(counter));
  const [settings, setSettings] = useState(() => location.hash === "#cookie-settings");

  useEffect(() => {
    const syncChoice = (event) => {
      if (event.key === preferenceKey || event.key === null) {
        setPreference(readPreference(counter));
      }
    };
    window.addEventListener("storage", syncChoice);
    return () => window.removeEventListener("storage", syncChoice);
  }, [counter]);

  useLayoutEffect(() => {
    setAnalyticsEnabled(counter, accepted === true);
  }, [counter, accepted]);

  useLayoutEffect(() => {
    const cleanups = [heroMotion(), sectionMotion(), terrainMotion()];
    const id = location.hash.slice(1);
    if (id)
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    return () => cleanups.forEach((cleanup) => cleanup?.());
  }, []);

  function closeSettings() {
    if (settings) document.getElementById("cookie-settings")?.focus({ preventScroll: true });
    setSettings(false);
  }

  function choose(allow) {
    const mapAllowed = allow || showMap;
    const saved = savePreference(counter, allow, mapAllowed);
    setPreference({
      accepted: allow && (saved || counter === null),
      showMap: mapAllowed,
    });
    closeSettings();
  }

  return (
    <>
      <div className="scroll-meter" aria-hidden="true" />
      <a className="skip" href="#main">
        К содержанию
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Offers />
        <Seam name="first" />
        <FirstGame />
        <Seam name="field" />
        <Field />
        <Seam name="gallery" />
        <Gallery />
        <Seam name="location" />
        <Location mapAllowed={showMap} />
        <FAQ />
        <Seam name="contact" />
        <Contact />
      </main>
      <Footer onCookieSettings={() => setSettings(true)} />
      <SectionRail />
      <div className="site-dock">
        {(accepted === null || settings) && (
          <Banner
            analyticsAvailable={counter !== null}
            accepted={accepted}
            settings={settings}
            onAccept={() => choose(true)}
            onRevoke={() => choose(false)}
            onClose={closeSettings}
          />
        )}
        <QuickBooking />
      </div>
    </>
  );
}
