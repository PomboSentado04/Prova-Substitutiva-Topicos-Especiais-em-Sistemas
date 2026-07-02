import { useEffect, useState } from "react";
import api from "../../../services/api";
import Pressao from "../../../models/Pressao";

function ListarPressoesPorClassificacao() {
    const [classificacao, setClassificacao] = useState("");
    const [pressoes, setPressoes] = useState<Pressao[]>([]);

    useEffect(() => {
        carregarPressaoAPI();
    }, [])

    async function carregarPressaoAPI(){
        try {
            const resposta = await api.get<Pressao[]>(`/api/pressao/listarporclassificacao/${String(classificacao)}`);
            setPressoes(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }
    
    return (
        <div>
            <h1>Listar Registros de Pressão por Classificação</h1>
            <form onSubmit={carregarPressaoAPI}>
                <div>
                <label>Classificação: </label>
                <input value={classificacao} required type="text" onChange={
                    (e : any) => {setClassificacao(e.target.value)}
                }/>
                <div>
                    <button type="submit">
                        Pesquisar
                    </button>
                </div>
            </div>
            </form>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nome Paciente</th>
                        <th>Pressão Máxima</th>
                        <th>Pressão Mínima</th>
                        <th>Classificação</th>
                        <th>Data do Registro</th>
                    </tr>
                </thead>
                <tbody>
                    {pressoes.map((pressao : Pressao) => (
                        <tr key={pressao.id}>
                            <td className="id">{pressao.id}</td>
                            <td>{pressao.nomePaciente}</td>
                            <td>{pressao.pressaoMaxima}</td>
                            <td>{pressao.pressaoMinima}</td>
                            <td>{pressao.classificacao}</td>
                            <td>{new Date(pressao.dataRegistro!).toLocaleDateString("pt-BR")}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListarPressoesPorClassificacao;