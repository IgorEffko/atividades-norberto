function calcular_media(){
    
    
    
    const resposta = document.getElementById("resposta"); 
    const nome_aluno = document.getElementById( "nome_aluno" );
    const nota1 = Number( document.getElementById( "nota1" ) );
    const nota2 = Number( document.getElementById( "nota2" ) );
    const nota3 = Number( document.getElementById( "nota3" ) );
    //nota4 = Number( document.getElementById( "nota4" ).value );

    let continuar;
    // Inicio do laço do...while
    do{
        //Pegando os valores atuais dos inputs
        let noem = nome_aluno.value;
        let n1 = parseFloat( nota1.value ); //ParseFloat serve para pegar o tetxo e transformar em um número quebrado
        let n2 = parseFloat( nota2.value );
        let n3 = parseFloat( nota3.value );

        //Calculo de média de 3 notas
        let media = (n1 + n2 + n3) / 3;

        const resultadoDiv = document.createElement("div");
        resultadoDiv.innerHTML = `<p><strong>Aluno:</strong> $(nome)|strong>Media:</strong>%{media.toFixed(2)}</p>`;

        document.body.appendChild( resultadoDiv );

        //Verifica a resposta do campo S/N

        continuar = resposta.value.charAt(0).toUpperCase();

        //Lógica de repetição
        //Se for (S), limpamos os campos para o usuário digitar
        //O próximo e o laço encerra sua volta atual.
        
        if (continuar === 'S'){
            nome_aluno.value = "";
            nota1.value = "";
            nota2.value = "";
            nota3.value = "";
            resposta.value = ""; 

            //Damos foco no nome para a próxima digitação
            nome_aluno.focus();
 
        } 
        //O break é necessario aqui pois, em ambiente web, o (do...while) não pode pausar a CPU esperando o usuário digitar
        

    document.getElementById( "media" ).innerHTML = nome_aluno + " teve a média de: " + media;
    console.log( nome_aluno );
    console.log( media );

    if ( resposta == "S" ) {
        console.log("Continua");
    } else {
        console.log("Pare");
    }while (media == "S");

    console.log("resultado");
    document.getElementById( "nome_aluno" ).value = "";
    resposta = document.getElementById("resposta").value = "";
     nota1 = Number( document.getElementById( "nota1" ).value = "");
    nota2 = Number( document.getElementById( "nota2" ).value = "" );
    nota3 = Number( document.getElementById( "nota3" ).value = "" );
 }
}