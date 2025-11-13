//O custo do barril será calculado por metro cúbico de volume interno útil (R$/m³) e o volume da garrafa será calculado centímetro cúbico de volume útil (R$/m³).
//Volume do cilindro (cm³): Vc=π.r2. Hcil, onde: r = raio da base [cm], Hcil = altura do cilindro [cm]
//Volume do barril (m³): Vb = [(π . h) / 12] . (2.y2 + z2), onde:
//h = altura[m], y = diâmetro maior [m] e z = diâmetro menor [m]
//O preço unitário do vinho em cm³ da garrafa é R$ 0.02 (dois centavos)
//Custo_garrafa (R$)=Vgarrafa (cm³) * preço_unitário (R$/cm³)
//Preço unitário do vinho no barril deve ser calculado sabendo que: 1 m³ = (100 cm)³ = 100 = 1.000.000 3cm³, logo: o preço é 1.000.000 * 0.02, ou seja, R$ 20.000,00 (vinte mil) para 1 m³ de barril.
//Custo_barrill (R$)=Vbarril (m³) * preço_vinho_no_barril_por_m³ (R$/m³)

function VolCilindro (raio, Hcil){
    return Math.PI * raio * raio * Hcil
}

function volumeBarril(H, Y, Z){
    return [(Math.PI * H)/12] * (2 * (Y ** 2) + (Z ** 2 ))
}

function verPrecoGarrafa(Vgarrafa, precoGarrafa){
    return Vgarrafa * precoGarrafa
}

function custobarril(Vbarril, precoVinho){
    return Vbarril * precoVinho

}



function principal(){
    let precoGarrafa = 0.02
    let precoVinho = 20000
    let  raio = 55
    let H =33
    let Y = 33
    let Z = 22
    let Hcil = 12
    let opcao = ``

    if(opcao === `barril`){

        let Vbarril = volumeBarril(H, Y, Z)
        let Precobarril = custobarril(Vbarril, precoVinho)

        console.log(`o volume do barril é ${VBarril}`)
        console.log(`o custo do barril é ${Precobarril}`)
        
    }else if(`garrafa`){
        let Vgarrafa = VolCilindro(raio, Hcil)
        let  custoGarrafa = verPrecoGarrafa(Vgarrafa, precoGarrafa)

        console.log(`o volume da garrafa é ${Vgarrafa}`)
        console.log(`o preço da garrafa é ${custoGarrafa}`)
    }

}
 principal()