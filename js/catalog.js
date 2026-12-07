// js/catalog.js

// 1. Находим элементы на странице
const productsContainer = document.getElementById('products-container')
const searchInput = document.getElementById('catalog-search')
const categorySelect = document.getElementById('catalog-category')
const sortSelect = document.getElementById('catalog-sort')
const statusMessage = document.getElementById('catalog-status')

// 2. Состояние интерфейса
const catalogState = {
  query: '',
  category: 'all',
  sort: 'default',
}

// 3. Функция создания HTML-карточки товара (БЕЗ innerHTML)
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
  // Используем любую картинку-заглушку или форматируем URL (для простоты используем одну)
  img.src =
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80'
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
  button.dataset.action = 'order' // Атрибут data-*
  button.dataset.productId = product.id // Атрибут data-*

  if (!product.isAvailable) {
    button.disabled = true
    button.textContent = 'Нет в наличии'
  }

  card.append(button)
  return card
}

// 4. Функция рендера (отрисовки) каталога
function renderCatalog() {
  productsContainer.textContent = '' // Очищаем контейнер

  // Фильтрация и сортировка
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

  // Вывод на страницу
  if (filteredProducts.length === 0) {
    statusMessage.textContent =
      'Товары не найдены. Попробуйте изменить параметры поиска.'
    statusMessage.style.color = 'red'
    return
  }

  statusMessage.textContent = `Найдено товаров: ${filteredProducts.length}`
  statusMessage.style.color = 'green'

  filteredProducts.forEach((product) => {
    const card = createProductCard(product)
    productsContainer.append(card)
  })
}

// 5. Обработчики событий
searchInput.addEventListener('input', (e) => {
  catalogState.query = e.target.value
  renderCatalog()
})

categorySelect.addEventListener('change', (e) => {
  catalogState.category = e.target.value
  renderCatalog()
})

sortSelect.addEventListener('change', (e) => {
  catalogState.sort = e.target.value
  renderCatalog()
})

// 6. Делегирование событий для кнопок "Заказать"
productsContainer.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action="order"]')
  if (!button) return // Если кликнули не по кнопке

  const productId = Number(button.dataset.productId)
  const product = products.find((p) => p.id === productId)

  if (product) {
    // Связываем с модалкой из main.js
    const selectedProductInput = document.getElementById('selected-product')
    const orderDialog = document.getElementById('order-dialog')
    if (selectedProductInput && orderDialog) {
      selectedProductInput.value = product.title
      orderDialog.showModal()
    }
  }
})

// Первый запуск каталога при загрузке страницы
renderCatalog()
