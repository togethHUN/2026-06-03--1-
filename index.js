

const employee = {
    _name: "Erős István",
    getName() {
       return this._name
    },
    setName(newName) {
        this._name = newName
    },

    get name() {                    //accessor    nem egyezhet meg az eredeti tulajdonság nevével
        return this._name
    },
    set name(newName) {
        this._name = newName
    }

}



employee.name = "Pite Irén"
console.log(employee.name)
//console.log(employee.getName())