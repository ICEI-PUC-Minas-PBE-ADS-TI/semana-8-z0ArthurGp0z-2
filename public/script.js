const catalogo = [

    {
        id: 1,
        titulo: "Breaking Bad",
        tipo: "serie",
        ano: 2008,
        generos: ["drama", "crime"],
        nota: 9.5,
        assistido: true
    },

    {
        id: 2,
        titulo: "Vingadores Ultimato",
        tipo: "filme",
        ano: 2019,
        generos: ["ação", "aventura"],
        nota: 8.9,
        assistido: true
    },

    {
        id: 3,
        titulo: "Interestelar",
        tipo: "filme",
        ano: 2014,
        generos: ["ficção científica", "drama"],
        nota: 9.2,
        assistido: false
    },

    {
        id: 4,
        titulo: "Dark",
        tipo: "serie",
        ano: 2017,
        generos: ["mistério", "ficção científica"],
        nota: 8.8,
        assistido: true
    },

    {
        id: 5,
        titulo: "The Batman",
        tipo: "filme",
        ano: 2022,
        generos: ["ação"],
        nota: 8.3,
        assistido: false
    },

    {
        id: 6,
        titulo: "Stranger Things",
        tipo: "serie",
        ano: 2016,
        generos: ["terror", "aventura"],
        nota: 8.7,
        assistido: true
    }

];


console.log(catalogo);

console.log("Título do primeiro item:");
console.log(catalogo[0].titulo);

console.log("Ano do último item:");
console.log(catalogo[catalogo.length - 1].ano);

console.log("Segundo gênero do terceiro item:");

if (catalogo[2] && catalogo[2].generos[1]) {
    console.log(catalogo[2].generos[1]);
} else {
    console.log("Esse item não possui segundo gênero.");
}

console.log("LISTAGEM DOS TÍTULOS:");

catalogo.forEach(item => {
    console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

const titulosEmCaixaAlta = catalogo.map(item => {
    return item.titulo.toUpperCase();
});

console.log("TÍTULOS EM MAIÚSCULO:");
console.log(titulosEmCaixaAlta);

const naoAssistidos = catalogo.filter(item => {
    return item.assistido === false;
});

console.log("QUANTIDADE DE NÃO ASSISTIDOS:");
console.log(naoAssistidos.length);

const itemTop = catalogo.find(item => item.nota >= 9);

console.log("PRIMEIRO ITEM COM NOTA >= 9:");

if (itemTop) {
    console.log(`${itemTop.titulo} - Nota: ${itemTop.nota}`);
} else {
    console.log("Nenhum item encontrado.");
}

const somaNotas = catalogo.reduce((acumulador, item) => {
    return acumulador + item.nota;
}, 0);

const mediaGeral = somaNotas / catalogo.length;

console.log("MÉDIA GERAL:");
console.log(mediaGeral.toFixed(2));


const assistidos = catalogo.filter(item => item.assistido);

const somaAssistidos = assistidos.reduce((acumulador, item) => {
    return acumulador + item.nota;
}, 0);

const mediaAssistidos = somaAssistidos / assistidos.length;

console.log("MÉDIA DOS ASSISTIDOS:");
console.log(mediaAssistidos.toFixed(2));

const existeAntigo = catalogo.some(item => item.ano < 2000);

console.log("EXISTE ITEM ANTES DE 2000?");
console.log(existeAntigo);


const todosTemGenero = catalogo.every(item => item.generos.length > 0);

console.log("TODOS POSSUEM GÊNERO?");
console.log(todosTemGenero);

const output = document.getElementById("output");


const filmes = catalogo.filter(item => item.tipo === "filme");

const series = catalogo.filter(item => item.tipo === "serie");


const ranking = [...catalogo]
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 3);


output.innerHTML = `

    <h2>Resumo do Catálogo</h2>

    <p>Total de itens: ${catalogo.length}</p>

    <p>Quantidade de filmes: ${filmes.length}</p>

    <p>Quantidade de séries: ${series.length}</p>

    <p>Quantidade de não assistidos: ${naoAssistidos.length}</p>

    <p>Média geral das notas: ${mediaGeral.toFixed(2)}</p>

    <h3>Top 3 Maiores Notas</h3>

    <ol>
        ${ranking.map(item => `
            <li>${item.titulo} - Nota ${item.nota}</li>
        `).join("")}
    </ol>

`;