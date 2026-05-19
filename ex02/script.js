let arr = [];
let result = "";

for(i = 0; i < 7; i++)
{
    let numeroInteiro = Math.floor(Math.random() * 10) + 1;
    arr[i] = numeroInteiro;

    result = result + `, ${arr[i]}`;
}

alert(`Os 7 números gerados foram: ${result}.`)