export function calculoValores(valorMerc, anoFab, combustivel) {
    //para o seguro
    const seguro = (valorMerc * 0.1)

    //para a idade do veículo
    const anoAtual = new Date().getFullYear()
    const idade = (anoAtual - anoFab)

    /*calculo IPVA
        Gasolina = 20%
        Etanol = 15%
        Biocombustível = 10%
        Hídrico = 8%
        Elétrico = 2%
        >=20 anos = isento
    */
   let taxa = 0;

   if (idade >= 20) {
    return{seguro, ipva: "Isento", idade}
   }
   switch (combustivel) {
    case 'gasolina' : taxa = 0.20; break;
    case 'etanol' : taxa = 0.15; break;
    case 'biocombustivel' : taxa = 0.10; break;
    case 'hidrico' : taxa = 0.08; break;
    case 'eletrico' : taxa = 0.02; break;
   }

   const ipva = (valorMerc * taxa)

   return {seguro, ipva, idade};
}