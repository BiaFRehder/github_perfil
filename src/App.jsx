import { useState } from "react";

import Perfil from "./components/Perfil";
import ReposList from "./components/ReposList";
import Formulario from "./components/Formulario";

function App() {
  const [nomeUsuario, setnomeUsuario] = useState('');

  const atualizaNome = (novoNome) => {
    setnomeUsuario(novoNome);
  }

  return (
    <>
      <Formulario handleResult={atualizaNome}/>

      {nomeUsuario.length > 4 && (
        <>
          <Perfil nomeUsuario={nomeUsuario} />
          <ReposList nomeUsuario={nomeUsuario} />
        </>
      )}
    </>
  )
}

export default App;
