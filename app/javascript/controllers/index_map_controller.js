import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static values = {
    markers: Array
  }

  connect() {
    this.map = window.L.map(this.element)

    window.L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }
    ).addTo(this.map)

    if (this.markersValue.length === 0) {
      this.map.setView([35.6812, 139.7671], 13)
      return
    }

    const bounds = []

    this.markersValue.forEach((event) => {
      const lat = Number(event.latitude)
      const lng = Number(event.longitude)

      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return
      }

      const marker = window.L.marker([lat, lng])
        .addTo(this.map)

      const content = document.createElement("div")
      const title = document.createElement("p")
      const link = document.createElement("a")

      title.textContent = event.name

      link.textContent = "イベント詳細を見る"
      link.href = `/events/${event.id}`

      content.appendChild(title)
      content.appendChild(link)

      marker.bindPopup(content)

      bounds.push([lat, lng])
    })

    if (bounds.length === 1) {
      this.map.setView(bounds[0], 14)
    } else if (bounds.length > 1) {
      this.map.fitBounds(bounds, {
        padding: [30, 30]
      })
    }
  }

  disconnect() {
    this.map?.remove()
  }
}
