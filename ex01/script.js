let notas = [];
let soma = 0;
for (i = 0; i < 10; i++)
{
    let num = Number(promot("Digite um número."));
    notas[i] = num;
}

for (i = 0; i < 10; i++)
{
    if (notas[i] % 2 == 0)
    {
        soma = soma + notas[i];
    }
}

alert(`A soma dos números é ${soma}`);