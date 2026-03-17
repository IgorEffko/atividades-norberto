function calcular(){
    let tempo, distancia
    
    tempo = Number (document.getElementById("tempo").value);
    distancia = Number (document.getElementById("distancia").value);

    vm = distancia / tempo;
    document.getElementById("vm").innerHTML = "O resultado é: " + vm + "km/h";
    console.log(vm);
   
    //comentar Ctrl + k + c
    //descomnetar Ctrl + k + u
}