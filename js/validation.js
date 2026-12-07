// js/validation.js
const orderPageForm = document.getElementById('order-page-form')
const orderPageError = document.getElementById('order-page-error')

if (orderPageForm) {
  orderPageForm.addEventListener('submit', (event) => {
    event.preventDefault() // Отменяем перезагрузку страницы

    orderPageError.textContent = '' // Очищаем старые ошибки

    const name = orderPageForm.elements['name'].value.trim()
    const email = orderPageForm.elements['email'].value.trim()
    const phone = orderPageForm.elements['phone'].value.trim()
    const product = orderPageForm.elements['product'].value
    const agreement = orderPageForm.elements['agreement'].checked

    let errors = []

    if (name.length < 2)
      errors.push('Введите корректное имя (минимум 2 буквы).')
    if (!email.includes('@')) errors.push('Введите корректный e-mail.')
    if (phone.length < 5) errors.push('Введите корректный номер телефона.')
    if (!product) errors.push('Выберите товар из списка.')
    if (!agreement) errors.push('Необходимо согласие на обработку данных.')

    if (errors.length > 0) {
      // Выводим ошибки на страницу (вместо alert)
      orderPageError.innerHTML =
        'Ошибки при заполнении:<br>' + errors.join('<br>')
      return
    }

    // Если ошибок нет
    orderPageError.textContent = 'Заказ успешно оформлен! Мы свяжемся с вами.'
    orderPageError.style.color = 'green'
    orderPageForm.reset()
  })
}
