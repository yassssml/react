import Header from './components/Header';
import Footer from './components/footer';
import BotaoContador from './components/Botao';
import Prato from './components/Prato';
import Bebidas from './components/Bebidas';

function App() {
    return (
        <>
            <Header />
            <div>
                <h1>Hello World!</h1>
                <p>Editando o app.jsx</p>
            </div>
            <div>
                <h2>Testando novos elementos</h2>
            </div>
            <BotaoContador />
            <Prato />
            <Bebidas />
            <Footer />
        </>
    );
}

export default App;
