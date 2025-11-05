import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Home from "./pages/Home";
import Telhados from "./pages/telhados-em-palhoca/Telhados";
import TelhadosCentro from "./pages/telhados-em-palhoca/TelhadosCentro";
import TelhadosPonteImaruim from "./pages/telhados-em-palhoca/TelhadosPonteImaruim";
import TelhadosGuardaEmbau from "./pages/telhados-em-palhoca/TelhadosGuardaEmbau";
import TelhadosCaminhoNovo from "./pages/telhados-em-palhoca/TelhadosCaminhoNovo";
import TelhadosBarraImaruim from "./pages/telhados-em-palhoca/TelhadosBarraImaruim";
import TelhadosPachecos from "./pages/telhados-em-palhoca/TelhadosPachecos";
import TelhadosEnseada from "./pages/telhados-em-palhoca/TelhadosEnseada";
import TelhadosPagani from "./pages/telhados-em-palhoca/TelhadosPagani";
import TelhadosPedraBranca from "./pages/telhados-em-palhoca/TelhadosPedraBranca";
import TelhadosPraiaFora from "./pages/telhados-em-palhoca/TelhadosPraiaFora";
import TelhadosPontal from "./pages/telhados-em-palhoca/TelhadosPontal";
import TelhadosBelaVista from "./pages/telhados-em-palhoca/TelhadosBelaVista";
import TelhadosPinheira from "./pages/telhados-em-palhoca/TelhadosPinheira";
import Encanador from "./pages/encanador-em-palhoca/Encanador";
import EncanadorCentro from "./pages/encanador-em-palhoca/EncanadorCentro";
import EncanadorPonteImaruim from "./pages/encanador-em-palhoca/EncanadorPonteImaruim";
import EncanadorGuardaEmbau from "./pages/encanador-em-palhoca/EncanadorGuardaEmbau";
import EncanadorCaminhoNovo from "./pages/encanador-em-palhoca/EncanadorCaminhoNovo";
import EncanadorBarraImaruim from "./pages/encanador-em-palhoca/EncanadorBarraImaruim";
import EncanadorPraiaFora from "./pages/encanador-em-palhoca/EncanadorPraiaFora";
import EncanadorPontal from "./pages/encanador-em-palhoca/EncanadorPontal";
import EncanadorBelaVista from "./pages/encanador-em-palhoca/EncanadorBelaVista";
import EncanadorPinheira from "./pages/encanador-em-palhoca/EncanadorPinheira";
import EncanadorEnseada from "./pages/encanador-em-palhoca/EncanadorEnseada";
import EncanadorPachecos from "./pages/encanador-em-palhoca/EncanadorPachecos";
import EncanadorPagani from "./pages/encanador-em-palhoca/EncanadorPagani";
import EncanadorPedraBranca from "./pages/encanador-em-palhoca/EncanadorPedraBranca";
import EncanadorSaoJose from "./pages/encanador-em-sao-jose/Encanador";
import EncanadorCentroSaoJose from "./pages/encanador-em-sao-jose/EncanadorCentro";
import EncanadorKobrasol from "./pages/encanador-em-sao-jose/EncanadorKobrasol";
import EncanadorForquilhinhas from "./pages/encanador-em-sao-jose/EncanadorForquilhinhas";
import EncanadorBarreiros from "./pages/encanador-em-sao-jose/EncanadorBarreiros";
import EncanadorRocado from "./pages/encanador-em-sao-jose/EncanadorRocado";
import EncanadorCampinas from "./pages/encanador-em-sao-jose/EncanadorCampinas";
import EncanadorPraiaComprida from "./pages/encanador-em-sao-jose/EncanadorPraiaComprida";
import EncanadorPicadasDoSul from "./pages/encanador-em-sao-jose/EncanadorPicadasDoSul";
import Eletricista from "./pages/eletricista-em-palhoca/Eletricista";
import EletricistaCentro from "./pages/eletricista-em-palhoca/EletricistaCentro";
import EletricistaPonteImaruim from "./pages/eletricista-em-palhoca/EletricistaPonteImaruim";
import EletricistaGuardaEmbau from "./pages/eletricista-em-palhoca/EletricistaGuardaEmbau";
import EletricistaCaminhoNovo from "./pages/eletricista-em-palhoca/EletricistaCaminhoNovo";
import EletricistaBarraImaruim from "./pages/eletricista-em-palhoca/EletricistaBarraImaruim";
import EletricistaPachecos from "./pages/eletricista-em-palhoca/EletricistaPachecos";
import EletricistaEnseada from "./pages/eletricista-em-palhoca/EletricistaEnseada";
import EletricistaPagani from "./pages/eletricista-em-palhoca/EletricistaPagani";
import EletricistaPedraBranca from "./pages/eletricista-em-palhoca/EletricistaPedraBranca";
import EletricistaPraiaFora from "./pages/eletricista-em-palhoca/EletricistaPraiaFora";
import EletricistaPontal from "./pages/eletricista-em-palhoca/EletricistaPontal";
import EletricistaBelaVista from "./pages/eletricista-em-palhoca/EletricistaBelaVista";
import EletricistaPinheira from "./pages/eletricista-em-palhoca/EletricistaPinheira";
import Pedreiro from "./pages/pedreiro-em-palhoca/Pedreiro";
import PedreiroCentro from "./pages/pedreiro-em-palhoca/PedreiroCentro";
import PedreiroPonteImaruim from "./pages/pedreiro-em-palhoca/PedreiroPonteImaruim";
import PedreiroGuardaEmbau from "./pages/pedreiro-em-palhoca/PedreiroGuardaEmbau";
import PedreiroCaminhoNovo from "./pages/pedreiro-em-palhoca/PedreiroCaminhoNovo";
import PedreiroBarraImaruim from "./pages/pedreiro-em-palhoca/PedreiroBarraImaruim";
import PedreiroPachecos from "./pages/pedreiro-em-palhoca/PedreiroPachecos";
import PedreiroEnseada from "./pages/pedreiro-em-palhoca/PedreiroEnseada";
import PedreiroPagani from "./pages/pedreiro-em-palhoca/PedreiroPagani";
import PedreiroPedraBranca from "./pages/pedreiro-em-palhoca/PedreiroPedraBranca";
import PedreiroPraiaFora from "./pages/pedreiro-em-palhoca/PedreiroPraiaFora";
import PedreiroPontal from "./pages/pedreiro-em-palhoca/PedreiroPontal";
import PedreiroBelaVista from "./pages/pedreiro-em-palhoca/PedreiroBelaVista";
import PedreiroPinheira from "./pages/pedreiro-em-palhoca/PedreiroPinheira";
import MaridoAluguel from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguel";
import MaridoAluguelCentro from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelCentro";
import MaridoAluguelPonteImaruim from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelPonteImaruim";
import MaridoAluguelGuardaEmbau from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelGuardaEmbau";
import MaridoAluguelCaminhoNovo from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelCaminhoNovo";
import MaridoAluguelBarraImaruim from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelBarraImaruim";
import MaridoAluguelPachecos from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelPachecos";
import MaridoAluguelEnseada from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelEnseada";
import MaridoAluguelPagani from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelPagani";
import MaridoAluguelPedraBranca from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelPedraBranca";
import MaridoAluguelPraiaFora from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelPraiaFora";
import MaridoAluguelPontal from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelPontal";
import MaridoAluguelBelaVista from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelBelaVista";
import MaridoAluguelPinheira from "./pages/marido-de-aluguel-em-palhoca/MaridoAluguelPinheira";
import Pintor from "./pages/pintor-em-palhoca/Pintor";
import PintorCentro from "./pages/pintor-em-palhoca/PintorCentro";
import PintorPonteImaruim from "./pages/pintor-em-palhoca/PintorPonteImaruim";
import PintorGuardaEmbau from "./pages/pintor-em-palhoca/PintorGuardaEmbau";
import PintorCaminhoNovo from "./pages/pintor-em-palhoca/PintorCaminhoNovo";
import PintorBarraImaruim from "./pages/pintor-em-palhoca/PintorBarraImaruim";
import PintorPachecos from "./pages/pintor-em-palhoca/PintorPachecos";
import PintorEnseada from "./pages/pintor-em-palhoca/PintorEnseada";
import PintorPagani from "./pages/pintor-em-palhoca/PintorPagani";
import PintorPedraBranca from "./pages/pintor-em-palhoca/PintorPedraBranca";
import PintorPraiaFora from "./pages/pintor-em-palhoca/PintorPraiaFora";
import PintorPontal from "./pages/pintor-em-palhoca/PintorPontal";
import PintorBelaVista from "./pages/pintor-em-palhoca/PintorBelaVista";
import PintorPinheira from "./pages/pintor-em-palhoca/PintorPinheira";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/empresa-de-telhados-em-palhoca" element={<Telhados />} />
            <Route path="/empresa-de-telhados-no-centro-de-palhoca" element={<TelhadosCentro />} />
            <Route path="/empresa-de-telhados-na-ponte-do-imaruim-palhoca" element={<TelhadosPonteImaruim />} />
            <Route path="/empresa-de-telhados-na-guarda-do-embau-palhoca" element={<TelhadosGuardaEmbau />} />
            <Route path="/empresa-de-telhados-no-caminho-novo-palhoca" element={<TelhadosCaminhoNovo />} />
            <Route path="/empresa-de-telhados-na-barra-do-imaruim-palhoca" element={<TelhadosBarraImaruim />} />
            <Route path="/empresa-de-telhados-no-pachecos-palhoca" element={<TelhadosPachecos />} />
            <Route path="/empresa-de-telhados-na-enseada-palhoca" element={<TelhadosEnseada />} />
            <Route path="/empresa-de-telhados-no-pagani-palhoca" element={<TelhadosPagani />} />
            <Route path="/empresa-de-telhados-na-pedra-branca-palhoca" element={<TelhadosPedraBranca />} />
            <Route path="/empresa-de-telhados-na-praia-de-fora-palhoca" element={<TelhadosPraiaFora />} />
            <Route path="/empresa-de-telhados-no-pontal-palhoca" element={<TelhadosPontal />} />
            <Route path="/empresa-de-telhados-na-bela-vista-palhoca" element={<TelhadosBelaVista />} />
            <Route path="/empresa-de-telhados-na-pinheira-palhoca" element={<TelhadosPinheira />} />
            <Route path="/encanador-em-palhoca" element={<Encanador />} />
            <Route path="/encanador-no-centro-de-palhoca" element={<EncanadorCentro />} />
            <Route path="/encanador-na-ponte-do-imaruim-palhoca" element={<EncanadorPonteImaruim />} />
            <Route path="/encanador-na-guarda-do-embau-palhoca" element={<EncanadorGuardaEmbau />} />
            <Route path="/encanador-no-caminho-novo-palhoca" element={<EncanadorCaminhoNovo />} />
            <Route path="/encanador-na-barra-do-imaruim-palhoca" element={<EncanadorBarraImaruim />} />
            <Route path="/encanador-na-praia-de-fora-palhoca" element={<EncanadorPraiaFora />} />
            <Route path="/encanador-no-pontal-palhoca" element={<EncanadorPontal />} />
            <Route path="/encanador-na-bela-vista-palhoca" element={<EncanadorBelaVista />} />
            <Route path="/encanador-na-pinheira-palhoca" element={<EncanadorPinheira />} />
            <Route path="/encanador-na-enseada-palhoca" element={<EncanadorEnseada />} />
            <Route path="/encanador-no-pachecos-palhoca" element={<EncanadorPachecos />} />
            <Route path="/encanador-no-pagani-palhoca" element={<EncanadorPagani />} />
            <Route path="/encanador-na-pedra-branca-palhoca" element={<EncanadorPedraBranca />} />
            <Route path="/encanador-em-sao-jose" element={<EncanadorSaoJose />} />
            <Route path="/encanador-no-centro-de-sao-jose" element={<EncanadorCentroSaoJose />} />
            <Route path="/encanador-em-kobrasol-sao-jose" element={<EncanadorKobrasol />} />
            <Route path="/encanador-em-forquilhinhas-sao-jose" element={<EncanadorForquilhinhas />} />
            <Route path="/encanador-em-barreiros-sao-jose" element={<EncanadorBarreiros />} />
            <Route path="/encanador-em-roçado-sao-jose" element={<EncanadorRocado />} />
            <Route path="/encanador-em-campinas-sao-jose" element={<EncanadorCampinas />} />
            <Route path="/encanador-em-praia-comprida-sao-jose" element={<EncanadorPraiaComprida />} />
            <Route path="/encanador-em-picadas-do-sul-sao-jose" element={<EncanadorPicadasDoSul />} />
            <Route path="/eletricista-em-palhoca" element={<Eletricista />} />
            <Route path="/eletricista-no-centro-de-palhoca" element={<EletricistaCentro />} />
            <Route path="/eletricista-na-ponte-do-imaruim-palhoca" element={<EletricistaPonteImaruim />} />
            <Route path="/eletricista-na-guarda-do-embau-palhoca" element={<EletricistaGuardaEmbau />} />
            <Route path="/eletricista-no-caminho-novo-palhoca" element={<EletricistaCaminhoNovo />} />
            <Route path="/eletricista-na-barra-do-imaruim-palhoca" element={<EletricistaBarraImaruim />} />
            <Route path="/eletricista-no-pachecos-palhoca" element={<EletricistaPachecos />} />
            <Route path="/eletricista-na-enseada-palhoca" element={<EletricistaEnseada />} />
            <Route path="/eletricista-no-pagani-palhoca" element={<EletricistaPagani />} />
            <Route path="/eletricista-na-pedra-branca-palhoca" element={<EletricistaPedraBranca />} />
            <Route path="/eletricista-na-praia-de-fora-palhoca" element={<EletricistaPraiaFora />} />
            <Route path="/eletricista-no-pontal-palhoca" element={<EletricistaPontal />} />
            <Route path="/eletricista-na-bela-vista-palhoca" element={<EletricistaBelaVista />} />
            <Route path="/eletricista-na-pinheira-palhoca" element={<EletricistaPinheira />} />
            <Route path="/pedreiro-em-palhoca" element={<Pedreiro />} />
            <Route path="/pedreiro-no-centro-de-palhoca" element={<PedreiroCentro />} />
            <Route path="/pedreiro-na-ponte-do-imaruim-palhoca" element={<PedreiroPonteImaruim />} />
            <Route path="/pedreiro-na-guarda-do-embau-palhoca" element={<PedreiroGuardaEmbau />} />
            <Route path="/pedreiro-no-caminho-novo-palhoca" element={<PedreiroCaminhoNovo />} />
            <Route path="/pedreiro-na-barra-do-imaruim-palhoca" element={<PedreiroBarraImaruim />} />
            <Route path="/pedreiro-no-pachecos-palhoca" element={<PedreiroPachecos />} />
            <Route path="/pedreiro-na-enseada-palhoca" element={<PedreiroEnseada />} />
            <Route path="/pedreiro-no-pagani-palhoca" element={<PedreiroPagani />} />
            <Route path="/pedreiro-na-pedra-branca-palhoca" element={<PedreiroPedraBranca />} />
            <Route path="/pedreiro-na-praia-de-fora-palhoca" element={<PedreiroPraiaFora />} />
            <Route path="/pedreiro-no-pontal-palhoca" element={<PedreiroPontal />} />
            <Route path="/pedreiro-na-bela-vista-palhoca" element={<PedreiroBelaVista />} />
            <Route path="/pedreiro-na-pinheira-palhoca" element={<PedreiroPinheira />} />
            <Route path="/marido-de-aluguel-em-palhoca" element={<MaridoAluguel />} />
            <Route path="/marido-de-aluguel-no-centro-de-palhoca" element={<MaridoAluguelCentro />} />
            <Route path="/marido-de-aluguel-na-ponte-do-imaruim-palhoca" element={<MaridoAluguelPonteImaruim />} />
            <Route path="/marido-de-aluguel-na-guarda-do-embau-palhoca" element={<MaridoAluguelGuardaEmbau />} />
            <Route path="/marido-de-aluguel-no-caminho-novo-palhoca" element={<MaridoAluguelCaminhoNovo />} />
            <Route path="/marido-de-aluguel-na-barra-do-imaruim-palhoca" element={<MaridoAluguelBarraImaruim />} />
            <Route path="/marido-de-aluguel-no-pachecos-palhoca" element={<MaridoAluguelPachecos />} />
            <Route path="/marido-de-aluguel-na-enseada-palhoca" element={<MaridoAluguelEnseada />} />
            <Route path="/marido-de-aluguel-no-pagani-palhoca" element={<MaridoAluguelPagani />} />
            <Route path="/marido-de-aluguel-na-pedra-branca-palhoca" element={<MaridoAluguelPedraBranca />} />
            <Route path="/marido-de-aluguel-na-praia-de-fora-palhoca" element={<MaridoAluguelPraiaFora />} />
            <Route path="/marido-de-aluguel-no-pontal-palhoca" element={<MaridoAluguelPontal />} />
            <Route path="/marido-de-aluguel-na-bela-vista-palhoca" element={<MaridoAluguelBelaVista />} />
            <Route path="/marido-de-aluguel-na-pinheira-palhoca" element={<MaridoAluguelPinheira />} />
            <Route path="/pintor-em-palhoca" element={<Pintor />} />
            <Route path="/pintor-no-centro-de-palhoca" element={<PintorCentro />} />
            <Route path="/pintor-na-ponte-do-imaruim-palhoca" element={<PintorPonteImaruim />} />
            <Route path="/pintor-na-guarda-do-embau-palhoca" element={<PintorGuardaEmbau />} />
            <Route path="/pintor-no-caminho-novo-palhoca" element={<PintorCaminhoNovo />} />
            <Route path="/pintor-na-barra-do-imaruim-palhoca" element={<PintorBarraImaruim />} />
            <Route path="/pintor-no-pachecos-palhoca" element={<PintorPachecos />} />
            <Route path="/pintor-na-enseada-palhoca" element={<PintorEnseada />} />
            <Route path="/pintor-no-pagani-palhoca" element={<PintorPagani />} />
            <Route path="/pintor-na-pedra-branca-palhoca" element={<PintorPedraBranca />} />
            <Route path="/pintor-na-praia-de-fora-palhoca" element={<PintorPraiaFora />} />
            <Route path="/pintor-no-pontal-palhoca" element={<PintorPontal />} />
            <Route path="/pintor-na-bela-vista-palhoca" element={<PintorBelaVista />} />
            <Route path="/pintor-na-pinheira-palhoca" element={<PintorPinheira />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
