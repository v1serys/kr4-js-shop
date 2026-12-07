// js/catalog.js

// 1. Находим элементы на странице
const productsContainer = document.getElementById('products-container')
const searchInput = document.getElementById('catalog-search')
const categorySelect = document.getElementById('catalog-category')
const sortSelect = document.getElementById('catalog-sort')
const statusMessage = document.getElementById('catalog-status')
const catalogCountBadge = document.getElementById('catalog-count-badge')
// 2. Состояние интерфейса
const catalogState = {
  query: '',
  category: 'all',
  sort: 'default',
}

// 3. Функция создания HTML-карточки товара
function createProductCard(product) {
  const card = document.createElement('article')
  card.classList.add('product-card')

  if (product.discountPercent > 0) {
    card.classList.add('product-card--discount')
    const badge = document.createElement('span')
    badge.classList.add('product-card__badge')
    badge.textContent = `Скидка -${product.discountPercent}%`
    card.append(badge)
  } else if (product.rating > 4.7) {
    card.classList.add('product-card--featured')
    const badge = document.createElement('span')
    badge.classList.add('product-card__badge')
    badge.textContent = 'Хит'
    card.append(badge)
  }

  const img = document.createElement('img')
  img.classList.add('product-card__image')
  img.src = product.image
  img.alt = product.title
  img.loading = 'lazy'
  card.append(img)

  const title = document.createElement('h3')
  title.classList.add('product-card__title')
  title.textContent = product.title
  card.append(title)

  const desc = document.createElement('p')
  desc.classList.add('product-card__description')
  desc.textContent = `Категория: ${product.category}. Рейтинг: ${product.rating}`
  card.append(desc)

  const price = document.createElement('p')
  price.classList.add('product-card__price')
  price.textContent = `Цена: ${product.price} руб.`
  card.append(price)

  const button = document.createElement('button')
  button.classList.add('button', 'button--primary', 'product-card__button')
  button.type = 'button'
  button.textContent = 'Заказать'
  button.dataset.action = 'order'
  button.dataset.productId = product.id

  if (!product.isAvailable) {
    button.disabled = true
    button.textContent = 'Нет в наличии'
  }

  card.append(button)
  return card
}

// 4. Функция рендера (отрисовки) каталога
function renderCatalog() {
  productsContainer.textContent = ''

  let filteredProducts = [...products]

  if (catalogState.query !== '') {
    filteredProducts = filteredProducts.filter((p) =>
      p.title.toLowerCase().includes(catalogState.query.toLowerCase()),
    )
  }

  if (catalogState.category !== 'all') {
    filteredProducts = filteredProducts.filter(
      (p) => p.category === catalogState.category,
    )
  }

  if (catalogState.sort === 'asc') {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (catalogState.sort === 'desc') {
    filteredProducts.sort((a, b) => b.price - a.price)
  }

  // Обновляем бейдж с количеством
  if (catalogCountBadge) {
    catalogCountBadge.textContent = filteredProducts.length
  }

  if (filteredProducts.length === 0) {
    statusMessage.textContent =
      'Товары не найдены. Попробуйте изменить параметры поиска.'
    statusMessage.style.color = 'red'
    return
  }

  statusMessage.textContent = `Показано товаров: ${filteredProducts.length}`
  statusMessage.style.color = 'green'

  filteredProducts.forEach((product) => {
    const card = createProductCard(product)
    productsContainer.append(card)
  })
}

// 5. Вспомогательная функция для сохранения состояния в localStorage
function saveStateToLocalStorage() {
  localStorage.setItem('catalogState', JSON.stringify(catalogState))
}

// 6. Обработчики событий
searchInput.addEventListener('input', (e) => {
  catalogState.query = e.target.value
  saveStateToLocalStorage() // Сохраняем
  renderCatalog()
})

categorySelect.addEventListener('change', (e) => {
  catalogState.category = e.target.value
  saveStateToLocalStorage() // Сохраняем
  renderCatalog()
})

sortSelect.addEventListener('change', (e) => {
  catalogState.sort = e.target.value
  saveStateToLocalStorage() // Сохраняем
  renderCatalog()
})

// 7. Делегирование событий для кнопок "Заказать"
productsContainer.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action="order"]')
  if (!button) return

  const productId = Number(button.dataset.productId)
  const product = products.find((p) => p.id === productId)

  if (product) {
    const selectedProductInput = document.getElementById('selected-product')
    const orderDialog = document.getElementById('order-dialog')
    if (selectedProductInput && orderDialog) {
      selectedProductInput.value = product.title
      orderDialog.showModal()
    }
  }
})

// =========================================================================
// 8. ВОССТАНОВЛЕНИЕ СОСТОЯНИЯ ИЗ LOCALSTORAGE ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
// =========================================================================
const savedState = localStorage.getItem('catalogState')
if (savedState) {
  const parsedState = JSON.parse(savedState)

  // Обновляем наш объект состояния
  Object.assign(catalogState, parsedState)

  // Важно: обновляем сами поля ввода (HTML), чтобы пользователь видел свои прошлые настройки
  searchInput.value = catalogState.query
  categorySelect.value = catalogState.category
  sortSelect.value = catalogState.sort
}

// 9. Первый запуск каталога при загрузке страницы
renderCatalog()
