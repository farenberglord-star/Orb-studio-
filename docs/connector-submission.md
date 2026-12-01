# Подача в каталог коннекторов Claude (готовит Клод, подаёт владелец)

Данные для формы (всё публично, без авторизации):
- Название: Orb Studio — open data for Europe
- URL сервера MCP: https://orbstudio.org/mcp (Streamable HTTP, чтение без ключа)
- Описание (одна строка): Read-only open data: European weather warnings, water levels, energy price context, radiation, air, transport and news-reliability signals, each with source and time.
- Документация: https://orbstudio.org/docs
- Политика конфиденциальности: https://orbstudio.org/privacy
- Поддержка: https://orbstudio.org/support (GitHub issues)
- Иконка: https://orbstudio.org/favicon.svg, https://orbstudio.org/apple-touch-icon.png
- Примеры запросов: «Есть ли сейчас предупреждения о погоде в Германии?»; «Цена электричества сегодня высокая по сравнению с прошлым годом?»; «Эльба выше нормы?»

Перед подачей проверить: (1) у каждого инструмента есть title и readOnlyHint (readOnlyHint: 140 вхождений, title — сверить скриптом по списку tools/list); (2) политика прочитана владельцем: он оператор, формулировки про хэш адреса сверить с кодом; (3) платные действия x402 не мешают каталогу — при необходимости подать без них.
Подаёт владелец со своего платного аккаунта Claude. ChatGPT apps — те же страницы.
