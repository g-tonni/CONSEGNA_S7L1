class Pets {
  constructor(_petName, _ownerName, _ownerSurname, _species, _breed) {
    this.petName = _petName
    this.ownerName = _ownerName
    this.ownerSurname = _ownerSurname
    this.species = _species
    this.breed = _breed
  }
  sameOwner = function (p2) {
    if (
      this.ownerName.toUpperCase() === p2.ownerName.toUpperCase() &&
      this.ownerSurname.toUpperCase() === p2.ownerSurname.toUpperCase()
    ) {
      return `${this.petName} e ${p2.petName} hanno lo stesso padrone, ${this.ownerName} ${this.ownerSurname}.`
    } else {
      return `Il padrone di ${this.petName} è ${this.ownerName} ${this.ownerSurname}, mentre quello di ${p2.petName} è ${p2.ownerName} ${p2.ownerSurname}.`
    }
  }
}

const petNameInput = document.getElementById('nome-cucciolo')
const ownerNameInput = document.getElementById('nome-padrone')
const ownerSurnameInput = document.getElementById('cognome-padrone')
const speciesInput = document.getElementById('tipo-animale')
const breedInput = document.getElementById('razza')

const listaPets = []

const form = document.getElementById('form-pets')
form.addEventListener('submit', (e) => {
  e.preventDefault()
  const name = petNameInput.value
  const owner = ownerNameInput.value
  const ownerSurname = ownerSurnameInput.value
  const specie = speciesInput.value
  const breed = breedInput.value

  const p = new Pets(name, owner, ownerSurname, specie, breed)
  console.log(p)
  listaPets.push(p)
  console.log(listaPets)

  if (listaPets.length >= 2) {
    console.log(p.sameOwner(listaPets[listaPets.length - 2]))
  }

  form.reset()
})
