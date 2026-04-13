let vida = 100
let dano = 30

let vidaRestante = (vida - dano);

console.log("VidaRestante: ",vidaRestante)

if(vidaRestante >= 0){
    console.log("Vivo");
}else if(vidaRestante <= 0){
    console.log("Morto");
}


