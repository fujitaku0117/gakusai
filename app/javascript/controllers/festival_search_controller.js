import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [
    "keyword",
    "prefecture",
    "month",
    "sort",
    "card",
    "count",
    "listView",
    "calendarView",
    "listBtn",
    "calendarBtn",
    "favCount",
    "favHeaderBtn",
    "favHeaderIcon",
    "resultsHeading",
    "emptyState",
    "emptyMessage"
  ]

  connect() {
    this.likedIds = new Set(JSON.parse(localStorage.getItem("likedFestivals") || "[]"))
    this.onlyFavorites = false
    this.selectedCategory = ""
    this.selectedMonthPill = ""
    this.updateFavoriteUI()
    this.sortCards()

    // URLに ?view=calendar がついていたらカレンダー表示で開く
    if (new URLSearchParams(window.location.search).get("view") === "calendar") {
      this.showCalendar()
    }
  }

  // キーワード・エリア・開催月・区分による絞り込み
  filter() {
    const query = this.keywordTarget.value.trim().toLowerCase()
    const selectedPref = this.prefectureTarget.value
    const selectedMonth = this.monthTarget.value
    const selectedCategory = this.selectedCategory || ""
    const selectedMonthPill = this.selectedMonthPill || ""
    let visibleCount = 0

    this.cardTargets.forEach((card) => {
      const univ = (card.dataset.university || "").toLowerCase()
      const title = (card.dataset.title || "").toLowerCase()
      const pref = card.dataset.prefecture || ""
      const month = card.dataset.month || ""
      const category = card.dataset.category || ""
      const id = card.dataset.id

      const matchesKeyword = !query || univ.includes(query) || title.includes(query)
      const matchesPref = !selectedPref || pref === selectedPref
      const matchesCategory = !selectedCategory || category === selectedCategory
      const matchesFav = !this.onlyFavorites || this.likedIds.has(id)

      // 月の判定（「10・11月以外」が選ばれているかチェック）
      let matchesMonth = true
      if (selectedMonthPill === "other") {
        matchesMonth = (month !== "10" && month !== "11")
      } else if (selectedMonth) {
        matchesMonth = (month === selectedMonth)
      }

      if (matchesKeyword && matchesPref && matchesMonth && matchesCategory && matchesFav) {
        card.classList.remove("is-hidden")
        visibleCount++
      } else {
        card.classList.add("is-hidden")
      }
    })

    this.countTarget.textContent = visibleCount

    // 0件メッセージの出し分け
    if (this.hasEmptyStateTarget) {
      const isEmpty = visibleCount === 0
      this.emptyStateTarget.classList.toggle("is-hidden", !isEmpty)

      if (isEmpty && this.hasEmptyMessageTarget) {
        this.emptyMessageTarget.textContent = this.onlyFavorites
          ? "まだお気に入りが登録されていません。気になる大学祭の♡を押して追加してください。"
          : "条件に一致する大学祭が見つかりませんでした。"
      }
    }
  }

  // カードの並び替え（開催日が近い順 / 大学名順）
  sortCards() {
    const sortBy = this.sortTarget.value
    const cards = [...this.cardTargets]

    cards.sort((a, b) => {
      if (sortBy === "date_asc") {
        const dateA = Number(a.dataset.date) || Number.MAX_SAFE_INTEGER
        const dateB = Number(b.dataset.date) || Number.MAX_SAFE_INTEGER
        return dateA - dateB
      } else if (sortBy === "univ_asc") {
        const kanaA = a.dataset.universityKana || a.dataset.university || ""
        const kanaB = b.dataset.universityKana || b.dataset.university || ""
        return kanaA.localeCompare(kanaB, "ja")
      }
      return 0
    })

    // 並び替えた順番でグリッド内に再配置
    cards.forEach((card) => this.listViewTarget.appendChild(card))
  }

  // 「気になる条件」ピルのクリック連動
  selectPill(event) {
    const clicked = event.currentTarget
    const type = clicked.dataset.pillType
    const val = clicked.dataset.pillVal

    if (type === "all") {
      this.element.querySelectorAll(".filter-pill").forEach((btn) => btn.classList.remove("is-active"))
      clicked.classList.add("is-active")
      this.selectedCategory = ""
      this.selectedMonthPill = ""
      this.prefectureTarget.value = ""
      this.monthTarget.value = ""
    } else {
      this.element.querySelector('[data-pill-type="all"]')?.classList.remove("is-active")

      if (type === "category") {
        if (this.selectedCategory === val) {
          this.selectedCategory = ""
          clicked.classList.remove("is-active")
        } else {
          this.element.querySelectorAll('[data-pill-type="category"]').forEach((btn) => btn.classList.remove("is-active"))
          this.selectedCategory = val
          clicked.classList.add("is-active")
        }
      } else if (type === "pref") {
        this.prefectureTarget.value = (this.prefectureTarget.value === val) ? "" : val
        this.element.querySelectorAll('[data-pill-type="pref"]').forEach((btn) => {
          btn.classList.toggle("is-active", btn.dataset.pillVal === this.prefectureTarget.value)
        })
      } else if (type === "month") {
        if (this.selectedMonthPill === val) {
          this.selectedMonthPill = ""
          this.monthTarget.value = ""
          clicked.classList.remove("is-active")
        } else {
          this.element.querySelectorAll('[data-pill-type="month"]').forEach((btn) => btn.classList.remove("is-active"))
          this.selectedMonthPill = val
          this.monthTarget.value = (val === "other") ? "" : val
          clicked.classList.add("is-active")
        }
      }
    }

    this.showList()
    this.filter()
  }

  // リスト表示に切り替え
  showList() {
    this.listViewTarget.classList.remove("is-hidden")
    this.calendarViewTarget.classList.add("is-hidden")
    this.listBtnTarget.classList.add("is-active")
    this.calendarBtnTarget.classList.remove("is-active")
  }

  // カレンダー表示に切り替え
  showCalendar() {
    this.listViewTarget.classList.add("is-hidden")
    this.calendarViewTarget.classList.remove("is-hidden")
    this.calendarBtnTarget.classList.add("is-active")
    this.listBtnTarget.classList.remove("is-active")
  }

  // お気に入り（♡）の切り替え
  toggleFavorite(event) {
    event.preventDefault()
    event.stopPropagation()
    const id = event.currentTarget.dataset.id

    if (this.likedIds.has(id)) {
      this.likedIds.delete(id)
    } else {
      this.likedIds.add(id)
    }

    localStorage.setItem("likedFestivals", JSON.stringify([...this.likedIds]))
    this.updateFavoriteUI()
    if (this.onlyFavorites) this.filter()
  }

  // ヘッダーのお気に入り絞り込み切り替え
  toggleFavoriteFilter() {
    this.onlyFavorites = !this.onlyFavorites
    this.updateFavoriteUI()
    this.showList()
    this.filter()
  }

  // お気に入り関連のUIを一括更新
  updateFavoriteUI() {
    this.favCountTarget.textContent = this.likedIds.size

    // カード内の♡ボタン更新
    this.element.querySelectorAll(".card-fav-btn").forEach((btn) => {
      const liked = this.likedIds.has(btn.dataset.id)
      btn.textContent = liked ? "♥" : "♡"
      btn.classList.toggle("is-liked", liked)
    })

    // ヘッダーの「お気に入り」ボタン更新
    if (this.hasFavHeaderBtnTarget) {
      this.favHeaderBtnTarget.classList.toggle("is-active", this.onlyFavorites)
      this.favHeaderBtnTarget.setAttribute("aria-pressed", String(this.onlyFavorites))
    }
    if (this.hasFavHeaderIconTarget) {
      this.favHeaderIconTarget.textContent = this.onlyFavorites ? "♥" : "♡"
    }

    // 一覧の見出し更新
    if (this.hasResultsHeadingTarget) {
      this.resultsHeadingTarget.textContent = this.onlyFavorites
        ? "♥ お気に入りの大学祭"
        : "該当する大学祭"
    }
  }
}