
String.prototype.kiir = function (){
    console.log(this.valueOf())
}


var nev = "János"

nev.kiir()

var city = "Szeged"

city.kiir()



function Jatekos(nev) {
    this.nev = nev
//     this.koszont = function (){
//         console.log(`Szia ${this.nev}`)
//     }
// 
}

Jatekos.prototype.koszont = function() {
    this.koszont = function (){
        console.log(`Szia ${this.nev}`)
    }
}

const dani = new Jatekos("Dániel")
const peti = new Jatekos("Péter")
//dani.koszont()