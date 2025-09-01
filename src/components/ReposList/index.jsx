import { useEffect, useState } from "react";

import styles from './ReposList.module.css';

const ReposList = ({ nomeUsuario }) => {
    const [repos, setRepos] = useState([]);
    const [estaCarregando, setEstaCarregando] = useState(true);
    const [deuErro, setDeuErro] = useState(false);

    useEffect(() => {
        setEstaCarregando(true);
        setDeuErro(false);
        // fetch faz a requisição no JS. Pega as infos
        fetch(`https://api.github.com/users/${nomeUsuario}/repos`)
            // o fetch pega os dados do api e coloca em uma variavel res, como json
            .then((res) => {
                if (!res.ok) {
                    throw new Error (`HTTP ${res.status}`);
                }
                return res.json();
            })
            .then(resJson => {
                setTimeout(() => {
                    setEstaCarregando(false);
                    setRepos(resJson);
                }, 2000);
            })
            .catch(e => {
                setEstaCarregando(false);
                setDeuErro(true);
            })
    }, [nomeUsuario]);

    return (
        <div className="container">
            {estaCarregando ? (
                <h1>Carregando...</h1>
            ) : deuErro ? (
                <h1>Este usuário não existe</h1>
            ) : (
                <ul className={styles.list}>
                    {/* Podemos desestruturar o repositório, para pegar as informações específicas, de id, name, language e html_url */}
                    {/* {repos.map(repositorio => ( */}
                    {repos.map(({ id, name, language, html_url }) => (
                        <li className={styles.listItem} key={id}>
                            <div className={styles.itemName}>
                                <b>Nome:</b> 
                                {name}
                            </div>
                            <div className={styles.itemLanguage}>
                                <b>Linguagem:</b> 
                                {language}
                            </div>
                            <a className={styles.itemLink} target="_blank" href={html_url}>Visitar no Github</a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default ReposList;