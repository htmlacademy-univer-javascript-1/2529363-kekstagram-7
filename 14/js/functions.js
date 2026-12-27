// ==========================================
// 1. Функция для проверки длины строки
// ==========================================
function checkStringLength(string, maxLength) {
  return string.length <= maxLength;
}

// ==========================================
// 2. Функция для проверки, является ли строка палиндромом
// ==========================================
function isPalindrome(string) {
  // Приводим строку к нижнему регистру и удаляем все пробелы
  const normalizedString = string.toLowerCase().replaceAll(' ', '');

  // Переворачиваем строку
  const reversedString = normalizedString.split('').reverse().join('');

  // Сравниваем нормализованную строку с перевернутой
  return normalizedString === reversedString;
}

// ==========================================
// 3. Дополнительное задание: Извлечение цифр
// ==========================================
function extractDigits(value) {
  // Преобразуем аргумент в строку (на случай, если пришло число)
  const stringValue = String(value);

  // Находим все цифры с помощью регулярного выражения
  const digits = stringValue.match(/\d/g);

  // Если цифр нет, возвращаем NaN
  if (!digits) {
    return NaN;
  }

  // Склеиваем цифры в строку и преобразуем в целое число
  // Number() или parseInt() автоматически избавятся от ведущих нулей (например, '007' станет 7)
  return Number(digits.join(''));
}

function canScheduleMeeting(workStart, workEnd, meetingStart, duration) {
  const toMinutes = (time) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const start = toMinutes(meetingStart);
  return start >= toMinutes(workStart) && start + duration <= toMinutes(workEnd);
}

// ==========================================
// Проверка работы функций (тесты из задания)
// ==========================================

function assertResult(actual, expected) {
  if (!Object.is(actual, expected)) {
    throw new Error(`Ожидалось ${expected}, получено ${actual}`);
  }
}

// Тесты для checkStringLength
assertResult(checkStringLength('проверяемая строка', 20), true);
assertResult(checkStringLength('проверяемая строка', 18), true);
assertResult(checkStringLength('проверяемая строка', 10), false);

// Тесты для isPalindrome
assertResult(isPalindrome('топот'), true);
assertResult(isPalindrome('ДовОд'), true);
assertResult(isPalindrome('Кекс'), false);
assertResult(isPalindrome('Лёша на полке клопа нашёл '), true);

// Тесты для extractDigits
assertResult(extractDigits('2023 год'), 2023);
assertResult(extractDigits('ECMAScript 2022'), 2022);
assertResult(extractDigits('1 кефир, 0.5 батона'), 105);
assertResult(extractDigits('агент 007'), 7);
assertResult(extractDigits('а я томат'), NaN);
assertResult(extractDigits(2023), 2023);
assertResult(extractDigits(-1), 1);
assertResult(extractDigits(1.5), 15);

// Тесты для canScheduleMeeting
assertResult(canScheduleMeeting('08:00', '17:30', '14:00', 90), true);
assertResult(canScheduleMeeting('8:0', '10:0', '8:0', 120), true);
assertResult(canScheduleMeeting('08:00', '14:30', '14:00', 90), false);
assertResult(canScheduleMeeting('14:00', '17:30', '08:0', 90), false);
assertResult(canScheduleMeeting('8:00', '17:30', '08:00', 900), false);
assertResult(canScheduleMeeting('08:5', '8:06', '8:05', 1), true);
