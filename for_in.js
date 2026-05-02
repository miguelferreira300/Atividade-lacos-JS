const aluno = {
    nome: "Miguel",
    nota: 10
};

for (let prop in aluno) {
    console.log("Propriedade encontrada: " + prop);
}