// ==========================================
// 1. ЛОГИКА МОДАЛЬНОГО ОКНА И ФОРМЫ
// ==========================================
const orderDialog = document.getElementById('order-dialog')
const orderButtons = document.querySelectorAll('.product-card__button')
const closeDialogButton = document.getElementById('close-order-dialog')
const selectedProductInput = document.getElementById('selected-product')

if (orderDialog) {
  orderButtons.forEach((button) => {
    if (button.tagName === 'BUTTON') {
      button.addEventListener('click', () => {
        const productName = button.dataset.product
        if (selectedProductInput) {
          selectedProductInput.value = productName
        }
        orderDialog.showModal()
      })
    }
  })
}

if (closeDialogButton && orderDialog) {
  closeDialogButton.addEventListener('click', () => {
    orderDialog.close()
  })
}

const orderForm = document.getElementById('order-form')
const successMessage = document.getElementById('success-message')

if (orderForm) {
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const formElements = Array.from(orderForm.elements)
    formElements.forEach((element) => {
      if (element.willValidate) {
        element.removeAttribute('aria-invalid')
      }
    })

    if (!orderForm.checkValidity()) {
      formElements.forEach((element) => {
        if (element.willValidate && !element.checkValidity()) {
          element.setAttribute('aria-invalid', 'true')
        }
      })
      orderForm.reportValidity()
      return
    }

    if (successMessage) {
      successMessage.hidden = false
    }
    orderForm.reset()
    if (orderDialog) {
      orderDialog.close()
    }
  })
}

const orderPageForm = document.getElementById('order-page-form')
if (orderPageForm) {
  orderPageForm.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!orderPageForm.checkValidity()) {
      orderPageForm.reportValidity()
      return
    }
    alert('Заказ в TechPulse успешно оформлен!')
    orderPageForm.reset()
  })
}

// ==========================================
// 2. ПРАКТИКА 16: МАССИВЫ И ФУНКЦИИ
// ==========================================

// Поиск по названию
function searchProducts(items, query) {
  const normalizedQuery = query.trim().toLowerCase()
  if (normalizedQuery === '') return items
  return items.filter((item) =>
    item.title.toLowerCase().includes(normalizedQuery),
  )
}

// Фильтрация по категории
function filterProductsByCategory(items, category) {
  if (category === 'all') return items
  return items.filter((item) => item.category === category)
}

// Фильтрация по наличию
function filterAvailableProducts(items) {
  return items.filter((item) => item.isAvailable)
}

// Сортировка по цене
function sortProductsByPrice(items, direction = 'asc') {
  const itemsCopy = [...items]
  if (direction === 'desc') {
    return itemsCopy.sort((a, b) => b.price - a.price)
  }
  return itemsCopy.sort((a, b) => a.price - b.price)
}

// Подсчет товаров в наличии
function countAvailableProducts(items) {
  return filterAvailableProducts(items).length
}

// Расчет общей стоимости
function calculateTotalPrice(items) {
  return items.reduce((sum, item) => sum + item.price, 0)
}

// Расчет средней цены
function calculateAveragePrice(items) {
  if (items.length === 0) return 0
  return calculateTotalPrice(items) / items.length
}

// Проверка в консоли (нужно для сдачи работы)
console.log('--- ПРОВЕРКА МЕТОДОВ МАССИВОВ ---')
console.log(
  'Все товары:',
  products.map((p) => p.title),
)
console.log('Поиск "науш":', searchProducts(products, 'науш'))
console.log(
  'Фильтр "audio":',
  filterProductsByCategory(products, 'audio').map((p) => p.title),
)
console.log('В наличии (кол-во):', countAvailableProducts(products))
console.log(
  'Сортировка по возрастанию:',
  sortProductsByPrice(products, 'asc').map((p) => `${p.title} - ${p.price}`),
)
console.log('Общая стоимость:', calculateTotalPrice(products), 'руб.')
console.log('Средняя цена:', calculateAveragePrice(products).toFixed(2), 'руб.')

// ==========================================
// 3. ВЫВОД СТАТИСТИКИ НА СТРАНИЦУ
// ==========================================
const statsTotalElement = document.getElementById('js-stats-total')
const statsAverageElement = document.getElementById('js-stats-average')

if (statsTotalElement && statsAverageElement) {
  const total = calculateTotalPrice(products)
  const average = calculateAveragePrice(products).toFixed(2)

  statsTotalElement.textContent = `Общая стоимость каталога: ${total} руб.`
  statsAverageElement.textContent = `Средняя цена товара: ${average} руб.`
}
