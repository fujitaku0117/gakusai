import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static values = {
    markers: Array
  }

  connect() {
    if (!window.L) return

    this.map = window.L.map(this.element)

    window.L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }
    ).addTo(this.map)

    if (this.markersValue.length === 0) {
      this.map.setView([35.6812, 139.7671], 11)
      return
    }

    const bounds = []

    this.markersValue.forEach((blog) => {
      const lat = Number(blog.latitude)
      const lng = Number(blog.longitude)

      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return
      }

      const marker = window.L.marker([lat, lng])
        .addTo(this.map)

      const content = document.createElement("div")
      const title = document.createElement("p")
      const link = document.createElement("a")

      title.textContent = blog.name
      title.style.margin = "0 0 6px"
      title.style.fontWeight = "bold"

      link.textContent = "大学祭の詳細を見る"
      link.href = `/blogs/${blog.id}`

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
    } else {
      // 有効な緯度・経度が1件も登録されていない場合の初期位置（東京周辺）
      this.map.setView([35.6812, 139.7671], 10)
    }
  }

  disconnect() {
    this.map?.remove()
  }
}