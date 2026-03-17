 function consultar() {
 
let nota1, nota2, nota3, nota4

nota1 = Number (document.getElementById("nota1").value);
nota2 = Number (document.getElementById("nota2").value);
nota3 = Number (document.getElementById("nota3").value);
nota4 = Number (document.getElementById("nota4").value);

media = nota1 + nota2 + nota3 + nota4;
media = media/4;

console.log(media);
console.log(nota1);
console.log(nota2);
console.log(nota3);
console.log(nota4);
}