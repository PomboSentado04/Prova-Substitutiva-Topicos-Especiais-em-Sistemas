import { useEffect, useState } from "react";
import api from "../../../services/api";
import Pressao from "../../../models/Pressao";
import { Link } from "react-router-dom";

function ListarPressoes() {
    const [pressoes, setPressoes] = useState<Pressao[]>([]);

    useEffect(() => {
        carregarPressaoAPI();
    }, [])

    async function carregarPressaoAPI(){
        try {
            const resposta = await api.get<Pressao[]>("/api/pressao/listar");
            setPressoes(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }
    
    return (
        <div>
            <h1>Listar Registros de Pressão</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nome Paciente</th>
                        <th>Pressão Máxima</th>
                        <th>Pressão Mínima</th>
                        <th>Classificação</th>
                        <th>Data do Registro</th>
                        <th>Alterar</th>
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
                            <td>
                                <Link to={`/pages/pressao/alterar/${pressao.id}`}>
                                    Alterar
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListarPressoes;