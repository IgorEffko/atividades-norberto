function calcular(){
    let celcius, fahrenheit
    
    celcius = Number (document.getElementById("celcius").value);
    fahrenheit = Number (document.getElementById("fahrenheit").value);

    resultado = celcius * 1.8 + 32;
    
    
    document.getElementById("resultado").innerHTML = "O resultado é: " + resultado;

   
   
    //comentar Ctrl + k + c
    //descomnetar Ctrl + k + u
}
