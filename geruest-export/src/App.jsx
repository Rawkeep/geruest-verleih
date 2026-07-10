import { useRouter, matchPath } from "./router.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { useTrackVisit } from "./hooks/useTrackVisit.js";

import Home from "./pages/Home.jsx";
import Katalog from "./pages/Katalog.jsx";
import Produkt from "./pages/Produkt.jsx";
import Leistungen from "./pages/Leistungen.jsx";
import Ablauf from "./pages/Ablauf.jsx";
import Referenzen from "./pages/Referenzen.jsx";
import UeberUns from "./pages/UeberUns.jsx";
import Kontakt from "./pages/Kontakt.jsx";
import Mietanfrage from "./pages/Mietanfrage.jsx";
import Bestaetigung from "./pages/Bestaetigung.jsx";
import Admin from "./pages/Admin.jsx";
import Impressum from "./pages/Impressum.jsx";
import Datenschutz from "./pages/Datenschutz.jsx";
import AGB from "./pages/AGB.jsx";
import NotFound from "./pages/NotFound.jsx";

function render(path) {
  const routes = [
    ["/", Home],
    ["/katalog", Katalog],
    ["/leistungen", Leistungen],
    ["/ablauf", Ablauf],
    ["/referenzen", Referenzen],
    ["/ueber-uns", UeberUns],
    ["/kontakt", Kontakt],
    ["/mietanfrage", Mietanfrage],
    ["/bestaetigung", Bestaetigung],
    ["/admin", Admin],
    ["/impressum", Impressum],
    ["/datenschutz", Datenschutz],
    ["/agb", AGB],
  ];
  for (const [pattern, Comp] of routes) {
    if (matchPath(pattern, path)) return <Comp />;
  }
  const prod = matchPath("/katalog/:slug", path);
  if (prod) return <Produkt slug={prod.slug} />;
  return <NotFound />;
}

export default function App() {
  const { path } = useRouter();
  useTrackVisit();
  return (
    <>
      <a href="#main" className="skip-link">Zum Inhalt springen</a>
      <Header />
      <main id="main">{render(path)}</main>
      <Footer />
    </>
  );
}
