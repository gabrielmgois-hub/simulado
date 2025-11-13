
function VolCilindro(raio, Hcil) {
    return Math.PI * raio * raio * Hcil
}

function verVolumeBarril(alturaBarril, diametroMaior, diametroMenor) {
    return ((Math.PI * alturaBarril) / 12) * (2 * (diametroMaior ** 2) + (diametroMenor ** 2))
}

function verPrecoGarrafa(Vgarrafa, precoGarrafa) {
    return Vgarrafa * precoGarrafa
}

function verCustobarril(Vbarril, precoVinho) {
    return Vbarril * precoVinho

}

let resposta = document.getElementById(`resposta`)

function principal() {

    let precoGarrafa = 0.02
    let precoVinho = 20000
    let raio = Number(document.getElementById(`raio`).value)
    let alturaBarril = Number(document.getElementById(`H`).value)
    let diametroMaior = Number(document.getElementById(`Y`).value)
    let diametroMenor = Number(document.getElementById(`Z`).value)
    let Hcil = Number(document.getElementById(`Hcil`).value)
    let opcao = document.getElementById(`opcao`).value


    resposta.innerHTML = ``

    if (opcao === `barril`) {

        let Vbarril = verVolumeBarril(alturaBarril, diametroMaior, diametroMenor)
        let Precobarril = verCustobarril(Vbarril, precoVinho)

        console.log(`o volume do barril é ${Vbarril}`)
        console.log(`o custo do barril é ${Precobarril}`)

        resposta.innerHTML += `o volume do barril é ${Vbarril} <br>`
        resposta.innerHTML += `o custo do barril é ${Precobarril} <br>`

    }else if (opcao === `garrafa`) {

        let Vgarrafa = VolCilindro(raio, Hcil)
        let custoGarrafa = verPrecoGarrafa(Vgarrafa, precoGarrafa)

        console.log(`o volume da garrafa é ${Vgarrafa}`)
        console.log(`o preço da garrafa é ${precoGarrafa}`)

        resposta.innerHTML += `o volume da garrafa é ${Vgarrafa} <br>`
        resposta.innerHTML += `o preço da garrafa é ${custoGarrafa} <br>`
    }



}

