import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { lazy, Suspense } from "react";

// Components
import Header from "./components/main/Header";
import Footer from "./components/main/Footer";

const Couple = lazy(() => import("./components/main/Couple"));
const Products = lazy(() => import("./components/main/Products"));
const ProductDetail = lazy(() => import("./components/main/ProductDetail"));

function App() {
  return (
    <>
      <Analytics />
      <BrowserRouter>
        <Header />
        <main>
          <Suspense fallback={<div>Carregando...</div>}>
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Couple />
                    <div id="cotasInfo">
                      <h2>Estamos animados para ver todos vocês!</h2>
                      <p>
                        Estamos muito animados para começar nossa eternidade
                        juntos!
                      </p>
                      <p>
                        O Senhor tem nos abençoado muito desde que decidimos nos
                        casar, e somos imensamente gratos por todas as bênçãos,
                        pelo carinho e por toda a ajuda que temos recebido ao
                        longo dessa jornada 💖
                      </p>
                      <p>
                        Para aqueles que gostariam de nos presentear e nos
                        ajudar a construir nosso novo lar, preparamos algumas
                        cotas com muito carinho! É só escolher a cota que deseja
                        presentear e clicar nela. Em seguida, aparecerá um QR
                        Code com o valor correspondente, e então é só escanear
                        usando o aplicativo do seu banco para realizar o Pix.
                      </p>
                      <p>
                        Toda ajuda é bem-vinda. Quem quiser contribuir com um
                        valor diferente dos disponíveis nas cotas pode fazer um
                        Pix usando a chave abaixo.
                      </p>
                      <p>Chave Pix: nickyoletta21@gmail.com</p>
                    </div>
                    <Products />
                  </>
                }
              />
              <Route path="/product/:id" element={<ProductDetail />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
