# Аудит impeccable — отчёт

Инструмент: [impeccable](https://github.com/pbakaus/impeccable) (детерминированный детектор UI-анти-паттернов).
Команда: `impeccable detect *.html assets/*`.

## Итог: 21 → 9 находок

### Исправлено (реальные анти-паттерны)
- **em-dash-overuse** (7 страниц) — убраны лишние длинные тире «—» в тексте (index 8→0, oborudovanie 8→0, tahografy 13→0, resheniya 6→0, o-kompanii 9→0, monitoring 7→0). Короткое тире «–», минус «−», диапазоны «−40…+85», годы «2007–2026» сохранены.
- **side-tab** (`styles.css`) — убрана левая граница `.demo-side` (классический AI-tell).
- **layout-transition** (`styles.css` + `app.js`) — анимация шкалы топлива переведена с `width` на `transform: scaleX()` (без layout thrash).
- **numbered-section-markers** (декоративные) — убраны «01–05» в списке фич ПО (monitoring), «01–03/01–07» заменены на ▸ и ✓ в фактах СКЗИ и чек-листе документов (tahografy).
- **single-font** (monitoring, oborudovanie) — добавлены явные объявления пары шрифтов (Geologica + Manrope + JetBrains Mono); детектор не резолвил их из CSS-переменных.

### Осталось (не дефекты — не правил, чтобы не ломать дизайн/контент)
- **flat-type-hierarchy** ×7 — ложно: детектор не вычисляет `clamp()`-заголовки из внешнего CSS и видит только мелкие инлайн-размеры. Реальная иерархия есть: h1/h2 = 30–74px (clamp) против body 14–16px.
- **numbered-section-markers** oborudovanie/resheniya («08, 10, 11, 12») — ложно: это фрагменты телефона `8 800 777-12-08` и цен, а не маркеры секций.
- **numbered-section-markers** o-kompanii («01–05») — легитимная нумерация шагов процесса (порядок осмыслен); «08» опять из телефона.

Принцип: не жертвовать выверенным дизайном и точностью контента ради эвристики линтера — это совпадает с философией самого impeccable.
