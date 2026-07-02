import { useEffect, useState } from "react";
import Pressao from "../../../models/Pressao";
import api from "../../../services/api";
import { useNavigate, useParams } from "react-router-dom";


function AlterarPressao(){
    const [nome, setNome] = useState("");
    const [pressaoMaxima, setMax] = useState("");
    const [pressaoMinima, setMin] = useState("");
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        buscarPressaoAPI();
    }, [])

    async function buscarPressaoAPI(){
        try {
            const resposta = await api.get<Pressao>(`/api/pressao/${id}`);

            setNome(String(resposta.data.nomePaciente));
            setMax(String(resposta.data.pressaoMaxima));
            setMin(String(resposta.data.pressaoMinima));
        } catch (error) {
            console.log(error);
        }
    }

    async function enviarPressaoAPI(e : any){
        e.preventDefault();
        
        try {
            const pressao : Pressao = {
                pressaoMaxima: Number(pressaoMaxima),
                pressaoMinima: Number(pressaoMinima)
            };

           const resposta = await api.put(`/api/pressao/alterar/${id}`, pressao);

            setMax("");
            setMin("");

            navigate("/");

            alert("Pressão alterada com sucesso!");
        } catch (error) {
            console.log(error);
        }

    }

    return(
        <div>
            <h1>Alterar Pressão</h1>
            <form onSubmit={enviarPressaoAPI}>
                <div>
                    <label>Nome do Paciente: {nome}</label>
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
                        Salvar
                    </button>
                </div>
            </form>
        </div>
    )
}

export default AlterarPressao;