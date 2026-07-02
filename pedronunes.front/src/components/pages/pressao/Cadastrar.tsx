import { useState } from "react";
import Pressao from "../../../models/Pressao";
import api from "../../../services/api";

function CadastrarPressao() {
    const [nome, setNome] = useState("");
    const [pressaoMaxima, setMax] = useState("");
    const [pressaoMinima, setMin] = useState("");

    async function enviarPressaoAPI(e : any){
        e.preventDefault();
        
        try {
            const pressao : Pressao = {
                nomePaciente: nome,
                pressaoMaxima: Number(pressaoMaxima),
                pressaoMinima: Number(pressaoMinima)
            };

           const resposta = await api.post("/api/pressao/cadastrar", pressao);

            setNome("");
            setMax("");
            setMin("");

            console.log(resposta.data);
            alert("Pressão cadastrada com sucesso.");
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>Cadastrar Pressão</h1>
            <form onSubmit={enviarPressaoAPI}>
                <div>
                    <label>Nome do Paciente: </label>
                    <input value={nome} required type="text" onChange={
                        (e : any) => {setNome(e.target.value)}
                    }/>
                </div>
                <div>
                    <label>Pressão Máxima:</label>
                    <input value={pressaoMaxima} required type="text" onChange={
                        (e : any) => {setMax(e.target.value)}
                    }/>
                </div>
                <div>
                    <label>Pressão Mínima:</label>
                    <input value={pressaoMinima} required type="text" onChange={
                        (e : any) => {setMin(e.target.value)}
                    }/>
                </div>
                <div>
                    <button type="submit">
                        Cadastrar
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CadastrarPressao;