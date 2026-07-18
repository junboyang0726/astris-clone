import { useRoute } from "./router";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Gallery } from "./pages/Gallery";
import { Product } from "./pages/Product";
import { Designer } from "./pages/Designer";
import Reviews from "./pages/Reviews";
import GemLibrary from "./pages/GemLibrary";
import Encyclopedia from "./pages/Encyclopedia";
import Articles from "./pages/Articles";
import Guide from "./pages/Guide";
import { LangProvider } from "./LangContext";

function App() {
  const { path, navigate } = useRoute();

  let page: React.ReactNode;
  if (path === "/" || path === "") {
    page = <Home navigate={navigate} />;
  } else if (path === "/gallery") {
    page = <Gallery navigate={navigate} />;
  } else if (path === "/designer") {
    page = <Designer navigate={navigate} />;
  } else if (path === "/reviews") {
    page = <Reviews />;
  } else if (path === "/gem-library") {
    page = <GemLibrary />;
  } else if (path === "/encyclopedia") {
    page = <Encyclopedia />;
  } else if (path === "/articles") {
    page = <Articles />;
  } else if (path === "/guide") {
    page = <Guide />;
  } else if (path.startsWith("/product/")) {
    const slug = path.replace("/product/", "");
    page = <Product slug={slug} navigate={navigate} />;
  } else {
    page = <Home navigate={navigate} />;
  }

  return (
    <LangProvider>
      <div className="min-h-screen flex flex-col bg-paper">
        <Header navigate={navigate} />
        <main className="flex-1">{page}</main>
        <Footer navigate={navigate} />
      </div>
    </LangProvider>
  );
}

export default App;