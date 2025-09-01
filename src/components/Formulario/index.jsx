import { useState } from "react";

import styles from './Formulario.module.css'

const Formulario = (props) => {
    const [usuario, setUsuario] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        props.handleResult(usuario);
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <input className={styles.input} type="text" placeholder="Nome de usuário" value={usuario} onChange={(e) => setUsuario(e.target.value)} />
            <button className={styles.btn} type="submit">Acessar perfil</button>
        </form>
    )
}

export default Formulario;