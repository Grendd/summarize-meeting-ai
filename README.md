# Meeting AI

Минималистичное приложение на Next.js для анализа расшифровок встреч. Оно формирует краткое резюме встречи и список задач с помощью OpenAI Responses API и Structured Outputs.

## Требования

- Node.js 20.9 или новее
- pnpm
- API key выбранного провайдера

## Запуск

1. Установите зависимости:

   ```bash
   pnpm install
   ```

2. Создайте `.env.local` в корне проекта на основе `.env.example`. Заполните ключи провайдеров, которыми планируете пользоваться:

   ```env
   OPENAI_API_KEY=ваш_openai_ключ
   OPENAI_MODEL=gpt-4o-mini

   OPENROUTER_API_KEY=ваш_openrouter_ключ
   OPENROUTER_MODEL=openrouter/free
   ```

   Ключи используются только сервером и не передаются в браузер. Для бесплатного теста создайте ключ в [OpenRouter](https://openrouter.ai/keys). Бесплатные модели имеют ограничения по частоте и доступности; `openrouter/free` выбирает доступную бесплатную модель.

3. Запустите режим разработки:

   ```bash
   pnpm dev
   ```

4. Откройте [http://localhost:3000](http://localhost:3000) и выберите провайдера в переключателе перед отправкой расшифровки.

## Проверки

```bash
pnpm typecheck
pnpm lint
pnpm build
```

## API

`POST /api/summarize` принимает JSON `{ "transcript": "...", "provider": "openai" }`. `provider` может быть `openai` или `openrouter`; поле необязательно и по умолчанию используется OpenAI. Сервер проверяет длину текста (от 20 до 100 000 символов) и возвращает `{ "summary": { ... } }`. Модель должна опираться на расшифровку и не добавлять отсутствующие сведения.

