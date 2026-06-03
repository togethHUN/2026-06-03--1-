

const penztarca = {                             // getter és setter nevei megegyezhetnek
    _egyenleg: 5000,
    get egyenleg() {
        return `${this._egyenleg} Ft`
    },
    set egyenleg(ujEgyenleg) {
        if(ujEgyenleg<0) {
            console.error("Hiba! Nem lehet negatív érték")
        }else{
            this._egyenleg = ujEgyenleg
        }
    }
}

console.log(penztarca.egyenleg)