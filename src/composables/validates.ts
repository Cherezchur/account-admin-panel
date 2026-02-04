const validateLogin = (_: any, value: string, callback: Function) => {
  if (!value || value.length < 4) {
    callback(new Error('Логин должен быть минимум 4 символа'))
  } else {
    callback()
  }
}

const validatePassword = (_: any, value: string, callback: Function) => {
  if (!value) {
    callback(new Error('Введите пароль'))
    return
  }

  const hasUppercase = /[A-ZА-ЯЁ]/.test(value)
  const hasNumber = /[0-9]/.test(value)
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value)

  if (!hasUppercase || !hasNumber || !hasSpecial) {
    callback(
      new Error(
        'Пароль должен содержать заглавную букву, число и спецсимвол'
      )
    )
  } else {
    callback()
  }
}

export { validateLogin, validatePassword };