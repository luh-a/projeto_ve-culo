//captura das referências do DOM
const formVeiculo = document.querySelector('#formulario-cadVeiculo')
const formResultado = document.querySelector('#divResultado')

//importação do calculo
import { calculoValores } from "./script_calculo";

formVeiculo.addEventListener('submit', function(event){
    //impedindo que a página recarregue
    event.preventDefault()

    const marca = document.querySelector('#marca').value;
    const anoFab = document.querySelector('#anoFab').value;
    const modelo = document.querySelector('#modelo').value;
    const placa = document.querySelector('#placa').value;
    const valorMerc = document.querySelector('#valorMerc').value;

    const combustivel = document.querySelector('input[name=combustivel]:checked').value;

    console.log(marca, anoFab, valorMerc, combustivel)

    //chamando a função
    const resultado = calculoValores(Number(valorMerc), Number(anoFab), combustivel);

    console.log(resultado);
})