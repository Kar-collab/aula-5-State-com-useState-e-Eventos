import React, { useState } from 'react';

// ==========================================
// COMPONENTES AUXILIARES (AULA 4 + EVENTOS AULA 5)
// ==========================================
function CardProduto({ nome, preco = 0, aoClicar }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px 0', borderRadius: '6px', backgroundColor: '#ffffff' }}>
      <h3>{nome}</h3>
      <p>Preço: R$ {preco.toFixed(2)}</p>
      {/* Aula 5: O clique aqui dispara a função que altera o estado no Pai */}
      <button onClick={() => aoClicar(nome)} style={{ padding: '6px 12px', cursor: 'pointer', backgroundColor: '#0a0a0a', color: '#fff', border: 'none', borderRadius: '4px' }}>
        Selecionar Produto
      </button>
    </div>
  );
}

function Painel({ children }) {
  return (
    <div style={{ background: '#f8e0eb', padding: '20px', borderRadius: '8px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Atividade Prática - Aula 5 (useState)</h2>
      <hr style={{ margin: '20px 0', borderColor: '#ddd' }} />
      {children}
    </div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL COM STATE (AULA 5)
// ==========================================
export default function App() {
  
  // 1. Criando o Estado para a lista de Alunos (Permite adicionar/remover itens da tela)
  const [alunos, setAlunos] = useState([
    { id: 1, nome: 'Ana', nota: 8.5 },
    { id: 2, nome: 'Bruno', nota: 4.2 },
    { id: 3, nome: 'Carlos', nota: 7.0 },
    { id: 4, nome: 'Diana', nota: 5.5 },
    { id: 5, nome: 'Eduardo', nota: 9.0 },
  ]);

  // 2. Criando o Estado para o Produto Selecionado e contador
  const [produtoSelecionado, setProdutoSelecionado] = useState('Nenhum');
  const [totalCliques, setTotalCliques] = useState(0);

  const listaProdutosIniciais = [
    { id: 101, nome: 'Teclado Mecânico', preco: 250 },
    { id: 102, nome: 'Mouse Gamer', preco: 150 },
    { id: 103, nome: 'Monitor 24"', preco: 890 },
  ];

  // Lógica de Evento da Aula 5: Atualiza múltiplos estados ao mesmo tempo
  const lidarComSelecaoProduto = (nomeProduto) => {
    setProdutoSelecionado(nomeProduto);
    setTotalCliques(totalCliques + 1);
  };

  // Lógica de Evento da Aula 5: Remove um aluno da lista dinamicamente
  const removerAlunosReprovados = () => {
    // Filtra mantendo apenas quem tem nota >= 6 e salva no estado
    const apenasAprovados = alunos.filter(aluno => aluno.nota >= 6);
    setAlunos(apenasAprovados);
  };

  return (
    <Painel>
      
      {/* SEÇÃO: CONTROLE DE ESTADO DE PRODUTOS */}
      <section style={{ backgroundColor: '#e9ecef', padding: '15px', borderRadius: '6px', marginBottom: '20px' }}>
        <h4>Interatividade (useState):</h4>
        <p>🔄 Produto Selecionado: <strong>{produtoSelecionado}</strong></p>
        <p>📈 Total de Cliques dados: <strong>{totalCliques}</strong></p>
      </section>

      {/* SEÇÃO: LISTA DINÂMICA DE ALUNOS */}
      <section>
        <h3>Listagem de Alunos</h3>
        <button onClick={removerAlunosReprovados} style={{ padding: '8px 12px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '15px' }}>
          🗑️ Limpar Reprovados da Tela (Filtrar via State)
        </button>

        <ul>
          {alunos.map((aluno) => (
            <li key={aluno.id} style={{ marginBottom: '10px' }}>
              {aluno.nome} — Nota: {aluno.nota}
              {aluno.nota >= 6 ? (
                <span style={{ marginLeft: '10px', padding: '2px 6px', background: '#096e21', color: '#ffffff', borderRadius: '4px', fontSize: '0.85rem' }}>
                  Aprovado
                </span>
              ) : (
                <span style={{ marginLeft: '10px', padding: '2px 6px', background: '#b90312', color: '#ffffff', borderRadius: '4px', fontSize: '0.85rem' }}>
                  Reprovado
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <hr style={{ margin: '20px 0', borderColor: '#ddd' }} />

      {/* SEÇÃO: LISTA DE COMPONENTES PRODUTOS */}
      <section>
        <h3>Produtos Disponíveis</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {listaProdutosIniciais.map((produto) => (
            <CardProduto
              key={produto.id}
              nome={produto.nome}
              preco={produto.preco}
              aoClicar={lidarComSelecaoProduto} 
            />
          ))}
        </div>
      </section>

    </Painel>
  );
}