import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static values = {
    latitude: Number,
    longitude: Number,
    editable: Boolean
  }

  connect() {
    const lat = this.latitudeValue
    const lng = this.longitudeValue

    this.map = window.L.map(this.element)

    this.map.setView([lat, lng], 13)

    window.L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }
    ).addTo(this.map)

    this.marker = window.L.marker([lat, lng], {
      draggable: this.editableValue
    }).addTo(this.map)

    if (this.editableValue) {
      this.updatePosition()

      this.marker.on("dragend", () => {
        this.updatePosition()
      })

      this.searchButton = document.getElementById("search-button")

      this.searchHandler = () => {
        this.searchPlace()
      }

      this.searchButton?.addEventListener(
        "click",
        this.searchHandler
      )
    }
  }

  updatePosition() {
    const position = this.marker.getLatLng()

    document.getElementById("latitude").textContent =
      position.lat

    document.getElementById("longitude").textContent =
      position.lng

    document.getElementById("latitude-input").value =
      position.lat

    document.getElementById("longitude-input").value =
      position.lng
  }

  async searchPlace() {
    const keyword =
      document.getElementById("place-search").value.trim()

    if (!keyword) {
      alert("場所を入力してください")
      return
    }

    const url =
      `https://nominatim.openstreetmap.org/search?format=jsonv2&accept-language=ja&limit=1&q=${encodeURIComponent(keyword)}`

    try {
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error("検索リクエストに失敗しました")
      }

      const data = await response.json()

      if (data.length === 0) {
        alert("場所が見つかりませんでした")
        return
      }

      const lat = Number(data[0].lat)
      const lng = Number(data[0].lon)

      this.map.setView([lat, lng], 16)
      this.marker.setLatLng([lat, lng])

      this.updatePosition()
    } catch (error) {
      alert("場所の検索に失敗しました")
      console.error(error)
    }
  }

  disconnect() {
    this.searchButton?.removeEventListener(
      "click",
      this.searchHandler
    )

    this.map?.remove()
  }
}
