const CONTACT_DETAILS = [
  {
      name: "Prajit Pradeep",
      contact: "+91 70130 95274",
      number: "+91-7013095274"
  },
  {
      name: "Shubhayu Basak",
      contact: "+91 70030 20982",
      number: "+91-7003020982"
  }
]

const contact_details = document.querySelector("#contact-details")

CONTACT_DETAILS.map((person) => {
  contact_details.innerHTML += `
  <p class="manager-contact mb-2">
 ${person.name} <br />
  <a href="tel:${person.number}">${person.contact}</a>
</p>`
console.log(person.name)
})
