import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  search() {
    const keyword = this.element.querySelector("#search").value.toLowerCase()
    const items = this.element.querySelectorAll(".item")

    items.forEach((item) => {
      const text = item.textContent.toLowerCase()

      if (text.includes(keyword)) {
        item.style.display = ""
      } else {
        item.style.display = "none"
      }
    })
  }
}