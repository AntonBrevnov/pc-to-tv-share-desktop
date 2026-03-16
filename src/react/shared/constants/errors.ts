export const ERRORS = {
  required: 'Поле обязательно',

  somethingWentWrong: 'Что-то пошло не так',
  somethingWentWrongWithReason: (reason: string) => `Что-то пошло не так: ${reason}`,

  minString: (value: number) => `Минимальное кол-во символов: ${value}`,
  maxString: (value: number) => `Максимальное кол-во символов: ${value}`,
  minNumber: (value: number) => `Минимальное значение: ${value}`,
  maxNumber: (value: number) => `Максимальное значение: ${value}`,
  minArray: (value: number) => `Минимальное кол-во элементов: ${value}`,
  maxArray: (value: number) => `Максимальное кол-во элементов: ${value}`,
  invalidPatter: (validPattern: string) =>
    `Значение не соответствует формату поля. Валидный формат: ${validPattern}`,

  connectionError: (reason: string) => `Не удалось подключиться к серверу: ${reason}`,

  startStreamingError: (reason: string) => `Не удалось запустить трансляцию: ${reason}`,
  stopStreamingError: (reason: string) => `Не удалось остановить трансляцию: ${reason}`,
};

