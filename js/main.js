// Элементы модального окна
const orderDialog = document.getElementById('order-dialog')
const orderButtons = document.querySelectorAll('.product-card__button')
const closeDialogButton = document.getElementById('close-order-dialog')
const selectedProductInput = document.getElementById('selected-product')

// Открытие модального окна при клике на «Заказать»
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

// Закрытие модального окна
if (closeDialogButton && orderDialog) {
  closeDialogButton.addEventListener('click', () => {
    orderDialog.close()
  })
}

// Элементы формы и сообщения
const orderForm = document.getElementById('order-form')
const successMessage = document.getElementById('success-message')

// Обработка отправки формы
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

// Обработка формы на отдельной странице заказа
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
// Практическая работа №15: Основы JavaScript
// ==========================================

// 1. Функция форматирования цены
function formatPrice(price) {
  return `${price} руб.`
}

// 2. Функция расчёта скидки (арифметические операторы)
function calculateFinalPrice(price, discountPercent) {
  const discountValue = (price * discountPercent) / 100
  return price - discountValue
}

// 3. Функция определения статуса (условный оператор if)
function getProductStatus(isAvailable) {
  if (isAvailable) {
    return 'В наличии'
  } else {
    return 'Нет в наличии'
  }
}

// 4. Функция формирования краткого описания
function getShortDescription(prod) {
  const finalPrice = calculateFinalPrice(prod.price, prod.discountPercent)
  const status = getProductStatus(prod.isAvailable)
  return `${prod.title} — ${formatPrice(finalPrice)} (Скидка ${prod.discountPercent}%). Статус: ${status}.`
}

// 5. Проверка с помощью логических и сравнительных операторов
const canBuy = product.price > 0 && product.isAvailable

// Вывод результатов в консоль браузера
console.log('--- ПРОВЕРКА ДАННЫХ ТОВАРА ---')
console.log('Название:', product.title)
console.log('Исходная цена:', formatPrice(product.price))
console.log(
  'Цена со скидкой:',
  formatPrice(calculateFinalPrice(product.price, product.discountPercent)),
)
console.log('Можно ли купить (цена > 0 И в наличии)?:', canBuy)
console.log('Краткое описание:', getShortDescription(product))

// 6. Безопасный вывод сообщения на страницу через textContent
const messageElement = document.querySelector('.js-message')
if (messageElement) {
  messageElement.textContent = `Специальное предложение: ${getShortDescription(product)}`
}
