document.addEventListener('DOMContentLoaded', function() {

    const botao = document.getElementById('calcular');
    const pesoInput = document.getElementById('peso');
    const alturaInput = document.getElementById('altura');
    const resultadoDiv = document.getElementById('resultado');

    botao.addEventListener('click', function() {

        const peso = parseFloat(pesoInput.value.replace(',', '.'));
        const altura = parseFloat(alturaInput.value.replace(',', '.'));


        const erro = validarEntradas(peso, altura);

        if (erro) {
            exibirResultado(resultadoDiv, erro, 'erro');
            return;
        }

        const imc = calcularIMC(peso, altura);
        const { nome: categoria, descricao } = determinarCategoria(imc);

        const mensagem = `Seu IMC é ${imc.toFixed(2)} - ${categoria}. ${descricao}`;

        exibirResultado(resultadoDiv, mensagem, 'sucesso');

        console.log(`Debug: Peso=${peso}, Altura=${altura}, IMC=${imc}, Categoria=${categoria}`);
    });
});

function validarEntradas(peso, altura) {
    if (isNaN(peso) || isNaN(altura)) {
        return 'Por favor, insira valores numéricos válidos para peso (em kg) e altura (em metros).';
    }

    if (peso <= 0 || altura <= 0) {
        return 'Peso e altura devem ser valores positivos.';
    }

    if (peso < 20 || peso > 300) {
        return 'Peso deve estar entre 20kg e 300kg.';
    }

    if (altura < 0.5 || altura > 2.5) {
        return 'Altura deve estar entre 0.5m e 2.5m.';
    }

    return null;
}

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function determinarCategoria(imc) {

    const categorias = {
        baixoPeso: { nome: 'Baixo peso', descricao: 'Você pode estar abaixo do peso ideal. Considere uma dieta equilibrada para ganhar massa.' },
        normal: { nome: 'Peso normal', descricao: 'Parabéns! Seu peso está dentro da faixa saudável. Mantenha hábitos saudáveis.' },
        sobrepeso: { nome: 'Sobrepeso', descricao: 'Você está acima do peso ideal. Considere exercícios e uma dieta balanceada.' },
        obesidade1: { nome: 'Obesidade - Grau 1', descricao: 'Risco moderado para saúde. Consulte um médico ou nutricionista para orientações.' },
        obesidade2: { nome: 'Obesidade - Grau 2', descricao: 'Risco alto para saúde. Procure ajuda profissional para controle de peso.' },
        obesidade3: { nome: 'Obesidade - Grau 3', descricao: 'Risco muito alto para saúde. Busque atendimento médico urgente.' }
    };

    if (imc < 18.5) return categorias.baixoPeso;
    if (imc < 25) return categorias.normal;
    if (imc < 30) return categorias.sobrepeso;
    if (imc < 35) return categorias.obesidade1;
    if (imc < 40) return categorias.obesidade2;
    return categorias.obesidade3;
}

function exibirResultado(div, mensagem, classe) {
    div.textContent = mensagem;

    div.classList.remove('sucesso', 'erro');
    div.classList.add(classe);

    div.style.display = 'block';
}
