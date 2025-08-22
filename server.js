// importtar módulo express
import express from "express";
import personagens from "./src/data/personagens.js";

// defiir constante para porta do servidos
const serverPort = 3000;
//Criar servidor com express
const app = express();
// Configurar servidor para aceitar JSON nas requisições
app.use(express.json());
// Criar rota GET "/" que retorna uma mensagem
app.get("/", (req, res) => {
   const htmlResponse = `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Terra-média | Uma Nova Era</title>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;700;900&display=swap" rel="stylesheet">
      <style>
        /* Estilos gerais para a página */
        body {
          /* Adiciona a imagem de fundo com um gradiente escuro por cima para legibilidade */
          background-image: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('');
          background-size: cover; /* Faz a imagem cobrir toda a área */
          background-position: center; /* Centraliza a imagem */
          background-attachment: fixed; /* Mantém a imagem fixa durante a rolagem */
          
          color: #fff; /* Texto branco */
          font-family: 'Poppins', sans-serif; /* Fonte moderna e limpa */
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
          text-align: center;
          overflow: hidden;
        }

        .container {
            max-width: 800px;
            padding: 40px;
            background-color: rgba(0,0,0,0.2); /* Adiciona um leve fundo ao container para destacar */
            border-radius: 15px;
            backdrop-filter: blur(2px); /* Efeito de desfoque sutil no fundo do container */
        }

        /* Estilo para o título principal */
        h1 {
          font-size: clamp(1.5rem, 5vw, 1.5rem); /* Tamanho de fonte grande e responsivo */
          font-weight: 900; /* Peso máximo da fonte para impacto */
          line-height: 1;
          margin: 0;
         
           */
        }

        /* Estilo para o subtítulo */
        p {
          font-size: clamp(1rem, 2.5vw, 1.25rem);
          font-weight: 300;
          margin: 20px 0 0; /* Ajuste na margem */
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Bem-vindo(a) ao mundo do Senhor dos Anéis</h1>
        <p>Uma jornada inesperada te aguarda.</p>
      </div>
    </body>
    </html>
  `;
  
  res.send(htmlResponse);
});

// rota personagens
app.get("/personagens", (req, res) => {
  res.send(personagens);
});

// rota id
app.get("/personagens/:id", (req, res) => {
  // Pega o ID da URL
  const id = parseInt(req.params.id);

  // Busca o bruxo pelo ID
  const personagem = personagens.find((b) => b.id === id);

  // Se encontrou, retorna os dados
  if (personagem) {
    res.json({
      success: true,
      message: `Personagem ${personagem.nome} encontrado! ⚡`,
      data: personagem,
    });
  } else {
    // Se não encontrou, retorna erro 404
    res.status(404).json({
      success: false,
      error: "Personagem não encontrado 😕",
      message: `Nenhum personagem com ID ${id} foi encontrado`,
      codigo: "WIZARD_NOT_FOUND",
    });
  }
});

// rota para nome

app.get("/personagens/nome/:nome", (req, res) => {
  let nome = req.params.nome;
  nome = nome.toLowerCase();
  const personagensNome = personagens.filter((b) =>
    b.nome.toLowerCase().includes(nome)
  );

  if (personagensNome.length > 0) {
    res.status(200).json({
      personagensNome,
    });
  } else {
    // Se não encontrou, retorna erro 404
    res.status(404).json({
      success: false,
      error: "personagem não encontrado 😕",
      message: `Nenhum personagem com nome ${nome} foi encontrado`,
      codigo: "WIZARD_NOT_FOUND",
    });
  }
});

// rota para raça
app.get("/personagens/raca/:raca", (req, res) => {
  let raca = req.params.raca;
  raca = raca.toLowerCase();
  const personagensRaca = personagens.filter((b) =>
    b.raca.toLowerCase().includes(raca)
  );

  if (personagensRaca.length > 0) {
    res.status(200).json({
      personagensRaca,
    });
  } else {
    // Se não encontrou, retorna erro 404
    res.status(404).json({
      success: false,
      error: "raça não encontrada 😕",
      message: `Nenhum personagem com raça ${raca} foi encontrado`,
      codigo: "WIZARD_NOT_FOUND",
    });
  }
});

// rota personagens vivos
app.get("/personagens/vivos/sim", (req, res) => {
  const personagensVivos = personagens.filter((b) => b.vivo === true);

  if (personagensVivos) {
    res.status(200).json({
      personagensVivos,
    });
  } else {
    // Se não encontrou, retorna erro 404
    res.status(404).json({
      success: false,
      error: "todos estão mortos 😕",
      message: `Nenhum personagem vivo foi encontrado`,
      codigo: "WIZARD_NOT_FOUND",
    });
  }
});

app.listen(serverPort, () => {
  console.log(
    `API- Senhor dos anéis está no ar em http://localhost:${serverPort}`
  );
});
