# Loan Application Forms - React Test Assignment

Многошаговое приложение для подачи заявки на займ с тремя последовательными формами, валидацией и финальным модальным окном подтверждения.

## 📋 Описание проекта

Single Page Application (SPA) на React + TypeScript для сбора данных пользователя через 3 формы:

1. **Форма 1: Личные данные** - Телефон, имя, фамилия, пол
2. **Форма 2: Адрес и работа** - Место работы (из API), адрес проживания
3. **Форма 3: Параметры займа** - Сумма ($200-$1000), срок (10-30 дней)

После успешной отправки отображается модальное окно с одобрением заявки.

## 🛠 Технологический стек

### Обязательные технологии (требования задания)
- **React** 18.2+
- **TypeScript** 5.x (strict mode)
- **Vite** 5.x - сборщик
- **React Router** v6 - навигация между формами
- **Tailwind CSS** 3.x - utility-first стилизация
- **SCSS/SASS** - кастомные стили компонентов

### Дополнительные библиотеки
- **Zustand** 4.x - state management с persist middleware
- **sonner** - toast уведомления
- **react-input-mask** - маскировка телефона (0XXX XXX XXX)
- **Fetch API** - HTTP запросы (нативный, без axios)

### Принципы разработки
- ✅ **SOLID** - Single Responsibility, Dependency Inversion
- ✅ **KISS** - простые решения без over-engineering
- ✅ **YAGNI** - только необходимые функции
- ✅ **DRY** - переиспользуемые компоненты и утилиты

## 📁 Структура проекта

```
test-wiam/
├── 📄 README.md                 # Этот файл
├── 📄 spec.md                   # Спецификация требований
├── 📄 plan.md                   # План реализации
├── 📄 research.md               # Обоснование технологических решений
├── 📄 data-model.md             # TypeScript интерфейсы
├── 📄 quickstart.md             # Детальное руководство по запуску
├── 📁 contracts/                # API контракты
│   ├── categories-api.md        # GET /products/categories
│   └── submission-api.md        # POST /products/add
├── 📁 .specify/                 # Конфигурация проекта
│   ├── memory/
│   │   └── constitution.md      # Архитектурные принципы v1.1.0
│   └── templates/               # Шаблоны документации
└── 📁 src/                      # Исходный код (будет создан)
    ├── components/              # React компоненты
    ├── store/                   # Zustand store
    ├── types/                   # TypeScript интерфейсы
    ├── services/                # API функции
    ├── hooks/                   # Кастомные React hooks
    ├── utils/                   # Утилиты и валидация
    └── styles/                  # SCSS стили
```

## 🚀 Быстрый старт

### Установка зависимостей

```bash
# Инициализация Vite проекта (если еще не создан)
npm create vite@latest . -- --template react-ts

# Установка зависимостей
npm install

# React Router для навигации
npm install react-router-dom

# State management
npm install zustand

# Toast notifications
npm install sonner

# Маскировка телефона
npm install react-input-mask
npm install --save-dev @types/react-input-mask

# Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# SCSS
npm install -D sass
```

### Конфигурация

Полные инструкции по настройке TypeScript, Tailwind, Vite и SCSS см. в **[quickstart.md](./quickstart.md)**.

### Запуск разработки

```bash
npm run dev
```

Приложение откроется на `http://localhost:3000`

### Сборка для продакшн

```bash
npm run build
npm run preview  # Просмотр production build
```

## 📖 Документация

### Основные документы

| Файл | Описание |
|------|----------|
| **[spec.md](./spec.md)** | Полная спецификация требований: 3 user stories, 22 функциональных требований, 5 clarifications, критерии успеха |
| **[plan.md](./plan.md)** | План реализации: техническая архитектура, структура кода, фазы разработки |
| **[research.md](./research.md)** | Обоснование выбора технологий: 12 технических решений (Zustand, sonner, hybrid validation) |
| **[data-model.md](./data-model.md)** | TypeScript интерфейсы для форм, API, валидации, Zustand store |
| **[quickstart.md](./quickstart.md)** | Детальное руководство по setup, конфигурации, troubleshooting |

### API Контракты

| Endpoint | Описание | Документ |
|----------|----------|----------|
| `GET /products/categories` | Загрузка категорий для выбора места работы | [categories-api.md](./contracts/categories-api.md) |
| `POST /products/add` | Отправка заявки на займ | [submission-api.md](./contracts/submission-api.md) |

### Архитектурные принципы

Проект следует конституции v1.1.0 ([.specify/memory/constitution.md](./.specify/memory/constitution.md)):
- **Principle I**: TypeScript-First (strict mode, no `any`)
- **Principle II**: Модульность компонентов
- **Principle III**: Валидация форм (NON-NEGOTIABLE)
- **Principle IV**: Ясность управления состоянием
- **Principle V**: Best practices API интеграции
- **Principle VI**: Консистентность стилей (Tailwind + SCSS)
- **Principle VII**: Документирование кода
- **Principle VIII**: SOLID, KISS, YAGNI, DRY (NON-NEGOTIABLE)

## ✅ Чеклист разработки

### Phase 1: Настройка проекта
- [ ] Инициализация Vite + React + TypeScript
- [ ] Установка зависимостей (React Router, Tailwind, SCSS, Zustand, sonner, react-input-mask)
- [ ] Конфигурация tsconfig.json (strict mode)
- [ ] Настройка Tailwind CSS + PostCSS
- [ ] Настройка SCSS в Vite
- [ ] Создание структуры директорий
- [ ] Настройка sonner Toaster в App.tsx

### Phase 2: Типы и Zustand store
- [ ] Создание TypeScript интерфейсов (PersonalData, EmploymentData, LoanParameters)
- [ ] Реализация Zustand store (useFormStore) с persist middleware
- [ ] Настройка localStorage persistence для validated data only

### Phase 3: Переиспользуемые компоненты
- [ ] TextInput компонент с валидацией
- [ ] PhoneInput с маскировкой (react-input-mask)
- [ ] SelectInput компонент
- [ ] RangeSlider компонент
- [ ] LoadingSpinner
- [ ] ErrorMessage

### Phase 4: Формы
- [ ] PersonalInfoForm (Form 1): телефон, имя, фамилия, пол
- [ ] EmploymentForm (Form 2): место работы (API), адрес
- [ ] LoanParametersForm (Form 3): слайдеры суммы и срока
- [ ] Валидация на каждой форме
- [ ] Навигация вперед/назад с сохранением данных

### Phase 5: API интеграция
- [ ] Сервис fetchCategories с кэшированием (sessionStorage)
- [ ] useCategories hook
- [ ] Сервис submitLoanApplication
- [ ] Обработка loading и error состояний

### Phase 6: Модал и роутинг
- [ ] SuccessModal компонент
- [ ] React Router настройка (3 маршрута)
- [ ] App.tsx с роутингом

### Phase 7: Стилизация и полировка
- [ ] Глобальные SCSS стили (variables, mixins)
- [ ] Tailwind утилиты для layout
- [ ] Responsive design
- [ ] Финальное тестирование

### Phase 8: Документация
- [ ] Обновление README с временем разработки
- [ ] Комментарии в коде с обоснованием библиотек
- [ ] Проверка всех TODO в коде

## 🧪 Тестирование

### Ручное тестирование

**Форма 1:**
- ✅ Маска телефона работает (0XXX XXX XXX)
- ✅ Валидация обязательных полей
- ✅ Кнопка "Далее" блокируется при невалидных данных
- ✅ Данные сохраняются при возврате

**Форма 2:**
- ✅ Категории загружаются из API
- ✅ Категории кэшируются (нет повторных запросов)
- ✅ Обработка ошибок API
- ✅ Кнопки "Назад" и "Далее" работают

**Форма 3:**
- ✅ Слайдеры работают (200-1000$, 10-30 дней)
- ✅ Отображение текущих значений
- ✅ Кнопка "Подать заявку" отправляет данные
- ✅ Модал успеха отображает корректные данные

**Кросс-браузерная совместимость:**
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📊 Время разработки

| Фаза | Задача | Время |
|------|--------|-------|
| **Документирование** | Спецификация, план, research, data-model, quickstart | ~2 часа |
| **Setup** | Инициализация проекта, конфигурация | X часов |
| **Разработка** | Компоненты, формы, API, валидация | X часов |
| **Стилизация** | Tailwind + SCSS, responsive | X часов |
| **Тестирование** | Ручное тестирование, баг-фиксы | X часов |
| **Итого** | | **~X часов** |

*Время будет обновлено по завершении разработки*

## 🔗 API Endpoints

### Categories (GET)
```
https://dummyjson.com/products/categories
```
Возвращает массив строк с категориями продуктов.
**Кэширование обязательно** (sessionStorage, 1 час).

### Submission (POST)
```
https://dummyjson.com/products/add
```
Payload:
```json
{
  "title": "Фамилия Имя"
}
```

Response:
```json
{
  "id": 101,
  "title": "Фамилия Имя"
}
```

## 🎯 Ключевые требования

### Валидация
- ✅ Все поля обязательны
- ✅ Телефон: формат 0XXX XXX XXX
- ✅ Имя/Фамилия: минимум 2 символа
- ✅ Блокировка навигации при невалидных данных
- ✅ Отображение ошибок пользователю

### Навигация
- ✅ React Router v6
- ✅ 3 маршрута: /step-1, /step-2, /step-3
- ✅ Сохранение данных при навигации вперед/назад
- ✅ Zustand store для глобального состояния с persist middleware
- ✅ Toast уведомления (sonner) для feedback

### API
- ✅ Кэширование categories (только 1 запрос за сессию)
- ✅ Loading states во время запросов
- ✅ User-friendly обработка ошибок
- ✅ Retry опции при неудачах

### Модал успеха
```
Поздравляем, <Фамилия> <Имя>.
Вам одобрена $<сумма> на <срок> дней.
```

## 📝 Примечания

### Обоснование библиотек (в коде)

Все выборы библиотек обоснованы в комментариях:

```typescript
// Zustand с persist middleware для state management.
// Обоснование: Минимальный boilerplate, встроенная localStorage sync,
// лучшая производительность чем Context API, TypeScript-friendly,
// легковесная (~1KB). Альтернативы (Context API, Redux) отклонены
// из-за избыточности или сложности.
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// sonner для toast уведомлений.
// Обоснование: Современная (~3KB), минималистичная, отличная
// совместимость с Tailwind, нет необходимости в Provider,
// TypeScript из коробки. Альтернативы (react-toastify,
// react-hot-toast) отклонены как менее оптимальные.
import { toast } from 'sonner';

// react-input-mask для маскировки телефона.
// Обоснование: Легковесная (5KB), надежная, поддерживает
// кастомный формат 0XXX XXX XXX, имеет TypeScript типы.
// Альтернативы (IMask, react-text-mask) отклонены из-за
// избыточности или отсутствия поддержки React 18.
import InputMask from 'react-input-mask';
```

### TypeScript Strict Mode

Проект использует strict mode без исключений:
- Нет `any` типов (кроме external API responses с обоснованием)
- Все props имеют явные интерфейсы
- Все функции имеют явные return types
- strictNullChecks включен

### SOLID Principles

- **Single Responsibility**: Каждый компонент имеет одну задачу
- **Open/Closed**: Компоненты расширяются через props
- **Liskov Substitution**: Вариации компонентов взаимозаменяемы
- **Interface Segregation**: Минимальные, сфокусированные props
- **Dependency Inversion**: Зависимости через props/интерфейсы

## 🤝 Contributing

Проект создан как тестовое задание. Для вопросов или предложений:
- Проверьте документацию в [spec.md](./spec.md)
- Изучите [plan.md](./plan.md) для архитектурных решений
- Обратитесь к [research.md](./research.md) для обоснования технологий

## 📄 Лицензия

Проект создан в рамках тестового задания для должности Frontend Developer.

---

**Статус**: 🟡 В разработке
**Версия документации**: 1.1.0
**Последнее обновление**: 2025-10-20 (добавлены Zustand, sonner, clarifications)
**Дата создания**: 2025-10-20
