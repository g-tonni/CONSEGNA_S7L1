class User {
  constructor(_firstname, _lastName, _age, _location) {
    this.firstName = _firstname
    this.lastName = _lastName
    this.age = _age
    this.location = _location
  }
  older = function (u2) {
    if (this.age > u2.age) {
      return `${this.firstName} ha ${this.age} anni ed è più vecchio di ${u2.firstName}, che ha ${u2.age} anni.`
    } else {
      return `${u2.firstName} ha ${u2.age} anni ed è più vecchio di ${this.firstName}, che ha ${this.age} anni.`
    }
  }
}

const u1 = new User('Diego', 'Rossi', 27, 'Roma')
console.log('UTENTE 1: ', u1)

const u2 = new User('Flavio', 'Verdi', 35, 'Milano')
console.log('UTENTE 2: ', u2)

const u3 = new User('Giorgio', 'Bianchi', 15, 'Firenze')
console.log('UTENTE 3: ', u3)

console.log('VECCHIAIA 1: ', u1.older(u2))
console.log('VECCHIAIA 2: ', u2.older(u3))
console.log('VECCHIAIA 3: ', u1.older(u3))
