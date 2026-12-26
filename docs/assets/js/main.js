(() => {
  "use strict";

  const SUPPORTED = ["ru", "en", "es", "de", "fr", "it", "zh"];
  const LANG_KEY = "raoli-lang";
  const THEME_KEY = "raoli-theme";

  const T = {
    ru: {
      "skip": "Перейти к содержимому",
      "nav.aria": "Основная навигация",
      "nav.home": "Главная",
      "nav.stack": "Стек",
      "nav.identity": "Айдентика",
      "nav.channels": "Каналы",
      "brand.home": "RAOLI — Главная",
      "lang.aria": "Выбрать язык",
      "theme.invert": "Инвертировать тему",
      "theme.restore": "Вернуть тему",
      "footer.nav.aria": "Навигация в футере",
      "footer.legal.aria": "Лицензии",
      "footer.note": "RAOLI™ — мой личный товарный знак (common law). Ассеты лицензируются по каталогам; для коммерческого использования сначала напишите мне.",
      "footer.top": "Наверх",
      "copy.done": "Скопировано:",
      "copy.error": "Не удалось скопировать",
      "title.home": "RAOLI — соло-креатор и AI-оркестратор",
      "title.stack": "RAOLI — мой рабочий стек",
      "title.identity": "RAOLI — моя айдентика",
      "title.channels": "RAOLI — где меня найти",
      "hero.eyebrow": "Соло-креатор и AI-оркестратор",
      "hero.lead": "Я один делаю контент с нейросетями: сам ищу факты, пишу сценарии, озвучиваю и публикую. Каждый выпуск проверяю своими глазами. Визуал держу в строгой системе: два цвета, один шрифт, ничего лишнего.",
      "hero.cta.stack": "Смотреть стек",
      "hero.cta.focus": "Как я работаю",
      "hero.sign": "Мой знак · RAOLI-sign.svg",
      "hero.meta.tokens": "Цвета бренда",
      "hero.meta.tools": "Инструменты в стеке",
      "hero.meta.channels": "Площадки, где я есть",
      "hero.meta.langs": "Языки этого сайта",
      "focus.title": "Чем я занимаюсь",
      "focus.lead": "Три направления — один человек. Каждую задачу я довожу до публикации, а не до папки с черновиками.",
      "focus.ai.title": "Оркестрация нейросетей",
      "focus.ai.desc": "Я сам подбираю модель под задачу и собираю цепочки промптов. Gemini ищет факты, DeepSeek помогает со структурой и логикой, Qwen переводит. Финальное слово всегда за мной.",
      "focus.content.title": "Видео, стримы, заметки",
      "focus.content.desc": "Пишу сценарии, озвучиваю через ElevenLabs и монтирую сам. Короткие видео — в TikTok, длинные — на YouTube, эфиры — на Twitch, заметки — в Telegram. График держу сам.",
      "focus.brand.title": "Мой визуальный порядок",
      "focus.brand.desc": "Два цвета, один шрифт, один знак — на аватаре, в видео и на этом сайте. Правила я записал в бренд-кит, чтобы ничего не расползалось.",
      "sections.title": "Разделы сайта",
      "sections.lead": "Три страницы обо мне: чем я работаю, как это выглядит и где меня найти.",
      "sections.stack.desc": "Пять инструментов, которыми я пользуюсь каждый день, и мой путь от идеи до публикации.",
      "sections.identity.desc": "Мои два цвета, шрифт, знак и правила, по которым я всё это использую.",
      "sections.channels.desc": "Шесть площадок, где я публикуюсь. У каждой — свой формат и своя роль.",
      "quick.title": "Быстрые ссылки",
      "tools.title": "Мой рабочий стек",
      "tools.lead": "Пять инструментов, у каждого своя роль. Каждый шаг моего пайплайна делает тот инструмент, который умеет это лучше всего.",
      "tools.grid.title": "Инструменты",
      "tools.pipe": "Мой пайплайн",
      "tools.pipe.1": "Ресёрч",
      "tools.pipe.2": "Сценарий и код",
      "tools.pipe.3": "Голос",
      "tools.pipe.4": "Публикация",
      "tools.pipe.1.desc": "Собираю факты, источники и референсы. Здесь мне помогает Gemini.",
      "tools.pipe.2.desc": "Структуру и черновики пишу с DeepSeek, код и автоматизацию — в VS Code.",
      "tools.pipe.3.desc": "Озвучиваю через ElevenLabs, перевожу и адаптирую через Qwen.",
      "tools.pipe.4.desc": "Публикую сам и по своему графику: TikTok, YouTube, Twitch и Telegram.",
      "tools.note": "Инструменты не взаимозаменяемы: каждый шаг делает свой инструмент, а каждый выпуск я проверяю сам перед публикацией.",
      "tools.open": "Открыть инструмент",
      "tools.vscode.tag": "Редактор",
      "tools.vscode.role": "Здесь я пишу сценарии, скрипты автоматизации и сам этот сайт. Одно окно для текста и кода.",
      "tools.deepseek.tag": "Рассуждения",
      "tools.deepseek.role": "Моя основная модель для сценариев: разбирает длинный контекст и помогает выстроить логику выпуска.",
      "tools.gemini.tag": "Ресёрч",
      "tools.gemini.role": "Мой разведчик: факты, источники и визуальные референсы, прежде чем я сажусь за сценарий.",
      "tools.qwen.tag": "Переводы",
      "tools.qwen.role": "Переводит мои сценарии и помогает адаптировать их под семь языков этого сайта.",
      "tools.elevenlabs.tag": "Голос",
      "tools.elevenlabs.role": "Голос моих видео и стримов. Я пишу текст — он превращает его в финальное аудио.",
      "identity.title": "Моя айдентика",
      "identity.lead": "Вся моя визуальная система — два цвета: один для фона, другой для сигнала. Остальное выводится из них. Клик по HEX копирует значение.",
      "identity.palette.title": "Палитра",
      "identity.black.desc": "Мой фон, тёмные поверхности и текст на золотом.",
      "identity.gold.desc": "Мой акцент: текст на тёмном, тонкие линии и активные состояния.",
      "identity.copy": "Скопировать HEX",
      "identity.contrast": "Золотой на чёрном — примерно 15:1, WCAG AAA для обычного текста. Обратная пара работает так же.",
      "identity.assets.title": "Мои ассеты",
      "identity.sign": "Знак",
      "identity.sign.note": "Мой знак для аватаров, фавиконок и мелких размещений. Минимум — 24 px.",
      "identity.word": "Логотип",
      "identity.word.note": "Моя горизонтальная подпись. Минимальная ширина — 96 px, охранное поле ≥ 25%.",
      "identity.type": "Шрифт",
      "identity.type.note": "Wix Madefor Text · WOFF2 для веба, TTF для десктопа · SIL OFL 1.1.",
      "identity.rules.title": "Как я это использую",
      "identity.rules.lead": "Короткая выжимка из моих README. Полные правила — в файлах LICENSE.",
      "identity.rules.color.title": "Цвета",
      "identity.rules.color.desc": "Только два цвета. Тонкие линии — золотой 15%, разделители — 30%. Третьего цвета в моей системе нет.",
      "identity.rules.logo.title": "Логотип",
      "identity.rules.logo.desc": "Знак и логотип я не растягиваю, не перекрашиваю и не украшаю эффектами. Охранное поле ≥ 25% высоты знака; знак ≥ 24 px, логотип ≥ 96 px.",
      "identity.rules.font.title": "Шрифт",
      "identity.rules.font.desc": "Один шрифт на всё: Wix Madefor Text. Веса только 500 / 700 / 800. WOFF2 для веба, TTF для десктопа. SIL OFL 1.1.",
      "identity.rules.name.title": "Имя",
      "identity.rules.name.desc": "Моё имя всегда прописными: RAOLI. Строчные — только в коде. Без сокращений и игр с регистром. RAOLI™ — мой товарный знак по общему праву.",
      "channels.title": "Где меня найти",
      "channels.lead": "Шесть площадок, где я публикуюсь. У каждой свой формат — я не дублирую одно и то же везде.",
      "channels.catalog.title": "Мои площадки",
      "channels.website": "Сайт",
      "channels.website.desc": "Этот сайт на GitHub Pages — мой хаб: проекты, материалы и все актуальные ссылки.",
      "channels.tiktok.desc": "Мои короткие вертикальные видео: клипы, тезисы, эксперименты.",
      "channels.telegram.desc": "Мои заметки и анонсы. Текст без алгоритмов — пишу, когда есть что сказать.",
      "channels.twitch.desc": "Мои эфиры: работаю вживую и общаюсь в чате.",
      "channels.youtube.desc": "Мои длинные видео: полные выпуски и разборы.",
      "channels.support": "Поддержать меня",
      "channels.support.desc": "DonationAlerts: если хотите поддержать мой продакшен напрямую — вам сюда.",
      "channels.tag.hub": "Хаб",
      "channels.tag.shorts": "Клипы",
      "channels.tag.text": "Текст",
      "channels.tag.live": "Эфир",
      "channels.tag.long": "Длинный формат",
      "channels.tag.support": "Поддержка",
      "channels.contact.title": "Связаться со мной",
      "channels.contact.desc": "Коллаборации, идеи или просто хотите пообщаться — пишите мне в Telegram. Там я отвечаю быстрее всего."
    },
    en: {
      "skip": "Skip to content",
      "nav.aria": "Primary navigation",
      "nav.home": "Home",
      "nav.stack": "Stack",
      "nav.identity": "Identity",
      "nav.channels": "Channels",
      "brand.home": "RAOLI — Home page",
      "lang.aria": "Select language",
      "theme.invert": "Invert theme",
      "theme.restore": "Restore theme",
      "footer.nav.aria": "Footer navigation",
      "footer.legal.aria": "Licenses",
      "footer.note": "RAOLI™ is my personal common-law trademark. Assets are licensed per directory; for commercial use, write to me first.",
      "footer.top": "Back to top",
      "copy.done": "Copied:",
      "copy.error": "Copy failed",
      "title.home": "RAOLI — Solo creator & AI orchestrator",
      "title.stack": "RAOLI — My working stack",
      "title.identity": "RAOLI — My identity",
      "title.channels": "RAOLI — Where to find me",
      "hero.eyebrow": "Solo creator & AI orchestrator",
      "hero.lead": "I make content with language models — research, scripts, voice, and publishing, all by myself. I check every release with my own eyes before it goes out. My visuals follow one strict system: two colors, one typeface, nothing extra.",
      "hero.cta.stack": "See my stack",
      "hero.cta.focus": "How I work",
      "hero.sign": "My symbol · RAOLI-sign.svg",
      "hero.meta.tokens": "Brand colors",
      "hero.meta.tools": "Tools in my stack",
      "hero.meta.channels": "Places I publish",
      "hero.meta.langs": "Site languages",
      "focus.title": "What I do",
      "focus.lead": "Three directions, one person. I take every task all the way to publication — not to a folder of drafts.",
      "focus.ai.title": "AI orchestration",
      "focus.ai.desc": "I pick the model for each task and build the prompt chains myself. Gemini digs up facts, DeepSeek helps with structure and logic, Qwen translates. I always have the final say.",
      "focus.content.title": "Videos, streams, notes",
      "focus.content.desc": "I write the scripts, voice them with ElevenLabs, and do the editing. Short videos go to TikTok, long ones to YouTube, live sessions to Twitch, notes to Telegram. I keep the schedule myself.",
      "focus.brand.title": "My visual discipline",
      "focus.brand.desc": "Two colors, one typeface, one symbol — on my avatar, in my videos, and on this site. I wrote the rules down in a brand kit so nothing drifts.",
      "sections.title": "Site sections",
      "sections.lead": "Three pages about me: what I work with, how it looks, and where to find me.",
      "sections.stack.desc": "The five tools I use every day and my path from idea to publish.",
      "sections.identity.desc": "My two colors, my typeface, my symbol, and the rules I follow when using them.",
      "sections.channels.desc": "Six places where I publish. Each has its own format and its own job.",
      "quick.title": "Quick links",
      "tools.title": "My working stack",
      "tools.lead": "Five tools, each with its own role. Every step of my pipeline is handled by the tool that does it best.",
      "tools.grid.title": "Tools",
      "tools.pipe": "My pipeline",
      "tools.pipe.1": "Research",
      "tools.pipe.2": "Script & code",
      "tools.pipe.3": "Voice",
      "tools.pipe.4": "Publish",
      "tools.pipe.1.desc": "I gather facts, sources, and references. Gemini helps me here.",
      "tools.pipe.2.desc": "I build structure and drafts with DeepSeek; code and automation live in VS Code.",
      "tools.pipe.3.desc": "ElevenLabs voices my narration; Qwen translates and adapts it.",
      "tools.pipe.4.desc": "I publish myself, on my own schedule: TikTok, YouTube, Twitch, and Telegram.",
      "tools.note": "The tools are not interchangeable: each step has its own tool, and I personally check every release before it goes out.",
      "tools.open": "Open tool",
      "tools.vscode.tag": "Editor",
      "tools.vscode.role": "Where I write scripts, automation, and this very site. One window for text and code.",
      "tools.deepseek.tag": "Reasoning",
      "tools.deepseek.role": "My main model for scripts: it digests long context and helps me structure the logic of an episode.",
      "tools.gemini.tag": "Research",
      "tools.gemini.role": "My scout: facts, sources, and visual references before I sit down to write.",
      "tools.qwen.tag": "Translation",
      "tools.qwen.role": "Translates my scripts and helps adapt them to the seven languages of this site.",
      "tools.elevenlabs.tag": "Voice",
      "tools.elevenlabs.role": "The voice of my videos and streams. I write the text; it turns it into the final audio.",
      "identity.title": "My identity",
      "identity.lead": "My whole visual system is two colors: one for the surface, one for the signal. Everything else derives from them. Click a HEX value to copy it.",
      "identity.palette.title": "Palette",
      "identity.black.desc": "My background, dark surfaces, and text on gold.",
      "identity.gold.desc": "My accent: text on dark, hairlines, and interaction states.",
      "identity.copy": "Copy HEX",
      "identity.contrast": "Gold on black is about 15:1 — WCAG AAA for normal text. The inverse pair works just as well.",
      "identity.assets.title": "My assets",
      "identity.sign": "Symbol",
      "identity.sign.note": "My symbol for avatars, favicons, and small placements. Minimum size 24 px.",
      "identity.word": "Wordmark",
      "identity.word.note": "My horizontal signature. Minimum width 96 px, clear space ≥ 25%.",
      "identity.type": "Typeface",
      "identity.type.note": "Wix Madefor Text · WOFF2 for web, TTF for desktop · SIL OFL 1.1.",
      "identity.rules.title": "How I use it",
      "identity.rules.lead": "A short summary of my READMEs. The LICENSE files are the source of truth.",
      "identity.rules.color.title": "Colors",
      "identity.rules.color.desc": "Only two colors. Hairlines: gold at 15%; dividers: 30%. There is no third color in my system.",
      "identity.rules.logo.title": "Logotype",
      "identity.rules.logo.desc": "I never stretch, recolor, or add effects to my mark. Clear space ≥ 25% of the symbol height; symbol ≥ 24 px, wordmark ≥ 96 px.",
      "identity.rules.font.title": "Typeface",
      "identity.rules.font.desc": "One typeface for everything: Wix Madefor Text. Weights fixed at 500 / 700 / 800. WOFF2 for web, TTF for desktop. SIL OFL 1.1.",
      "identity.rules.name.title": "Name",
      "identity.rules.name.desc": "My name is always uppercase: RAOLI. Lowercase only in code identifiers. No abbreviations, no re-casing. RAOLI™ is my common-law trademark.",
      "channels.title": "Where to find me",
      "channels.lead": "Six places where I publish. Each has its own format — I don't post the same thing everywhere.",
      "channels.catalog.title": "My platforms",
      "channels.website": "Website",
      "channels.website.desc": "This GitHub Pages site is my hub: projects, materials, and all current links.",
      "channels.tiktok.desc": "My short vertical videos: clips, theses, experiments.",
      "channels.telegram.desc": "My notes and announcements. Text without algorithms — I post when I have something to say.",
      "channels.twitch.desc": "My live streams: I work on air and talk to the chat.",
      "channels.youtube.desc": "My long-form videos: full episodes and breakdowns.",
      "channels.support": "Support me",
      "channels.support.desc": "DonationAlerts: if you want to support my production directly, this is the place.",
      "channels.tag.hub": "Hub",
      "channels.tag.shorts": "Shorts",
      "channels.tag.text": "Text",
      "channels.tag.live": "Live",
      "channels.tag.long": "Long-form",
      "channels.tag.support": "Support",
      "channels.contact.title": "Get in touch",
      "channels.contact.desc": "Collabs, ideas, or just want to talk — write to me on Telegram. That's where I reply fastest."
    },
    es: {
      "skip": "Saltar al contenido",
      "nav.aria": "Navegación principal",
      "nav.home": "Inicio",
      "nav.stack": "Stack",
      "nav.identity": "Identidad",
      "nav.channels": "Canales",
      "brand.home": "RAOLI — Página de inicio",
      "lang.aria": "Seleccionar idioma",
      "theme.invert": "Invertir tema",
      "theme.restore": "Restaurar tema",
      "footer.nav.aria": "Navegación del pie",
      "footer.legal.aria": "Licencias",
      "footer.note": "RAOLI™ es mi marca personal de derecho común. Los assets se licencian por directorio; para uso comercial, escríbeme primero.",
      "footer.top": "Volver arriba",
      "copy.done": "Copiado:",
      "copy.error": "Error al copiar",
      "title.home": "RAOLI — Creador en solitario y orquestador de IA",
      "title.stack": "RAOLI — Mi stack de trabajo",
      "title.identity": "RAOLI — Mi identidad",
      "title.channels": "RAOLI — Dónde encontrarme",
      "hero.eyebrow": "Creador en solitario y orquestador de IA",
      "hero.lead": "Hago contenido con modelos de lenguaje: investigación, guiones, voz y publicación, todo lo hago yo. Reviso cada pieza con mis propios ojos antes de publicarla. Mi identidad visual sigue un sistema estricto: dos colores, una tipografía, nada de más.",
      "hero.cta.stack": "Ver mi stack",
      "hero.cta.focus": "Cómo trabajo",
      "hero.sign": "Mi símbolo · RAOLI-sign.svg",
      "hero.meta.tokens": "Colores de marca",
      "hero.meta.tools": "Herramientas en mi stack",
      "hero.meta.channels": "Dónde publico",
      "hero.meta.langs": "Idiomas del sitio",
      "focus.title": "A qué me dedico",
      "focus.lead": "Tres direcciones, una sola persona. Llevo cada tarea hasta la publicación, no hasta una carpeta de borradores.",
      "focus.ai.title": "Orquestación de IA",
      "focus.ai.desc": "Elijo yo el modelo para cada tarea y monto las cadenas de prompts. Gemini busca los datos, DeepSeek ayuda con la estructura y la lógica, Qwen traduce. La última palabra siempre es mía.",
      "focus.content.title": "Vídeos, directos, notas",
      "focus.content.desc": "Escribo los guiones, los locuto con ElevenLabs y monto yo mismo. Los vídeos cortos van a TikTok, los largos a YouTube, los directos a Twitch y las notas a Telegram. El calendario lo llevo yo.",
      "focus.brand.title": "Mi disciplina visual",
      "focus.brand.desc": "Dos colores, una tipografía, un símbolo: en mi avatar, en mis vídeos y en este sitio. Escribí las reglas en un kit de marca para que nada se desordene.",
      "sections.title": "Secciones del sitio",
      "sections.lead": "Tres páginas sobre mí: con qué trabajo, cómo se ve y dónde encontrarme.",
      "sections.stack.desc": "Las cinco herramientas que uso a diario y mi camino de la idea a la publicación.",
      "sections.identity.desc": "Mis dos colores, mi tipografía, mi símbolo y las reglas que sigo al usarlos.",
      "sections.channels.desc": "Seis sitios donde publico. Cada uno tiene su formato y su papel.",
      "quick.title": "Enlaces rápidos",
      "tools.title": "Mi stack de trabajo",
      "tools.lead": "Cinco herramientas, cada una con su papel. Cada paso de mi pipeline lo hace la herramienta que mejor lo sabe hacer.",
      "tools.grid.title": "Herramientas",
      "tools.pipe": "Mi pipeline",
      "tools.pipe.1": "Investigación",
      "tools.pipe.2": "Guion y código",
      "tools.pipe.3": "Voz",
      "tools.pipe.4": "Publicación",
      "tools.pipe.1.desc": "Reúno datos, fuentes y referencias. Aquí me ayuda Gemini.",
      "tools.pipe.2.desc": "La estructura y los borradores los trabajo con DeepSeek; el código y la automatización viven en VS Code.",
      "tools.pipe.3.desc": "ElevenLabs pone la voz a mi narración; Qwen la traduce y la adapta.",
      "tools.pipe.4.desc": "Publico yo mismo, con mi propio calendario: TikTok, YouTube, Twitch y Telegram.",
      "tools.note": "Las herramientas no son intercambiables: cada paso tiene su herramienta, y yo reviso cada pieza antes de publicarla.",
      "tools.open": "Abrir herramienta",
      "tools.vscode.tag": "Editor",
      "tools.vscode.role": "Aquí escribo guiones, automatización y este mismo sitio. Una sola ventana para texto y código.",
      "tools.deepseek.tag": "Razonamiento",
      "tools.deepseek.role": "Mi modelo principal para guiones: digiere contextos largos y me ayuda a estructurar la lógica del episodio.",
      "tools.gemini.tag": "Investigación",
      "tools.gemini.role": "Mi explorador: datos, fuentes y referencias visuales antes de sentarme a escribir.",
      "tools.qwen.tag": "Traducción",
      "tools.qwen.role": "Traduce mis guiones y me ayuda a adaptarlos a los siete idiomas de este sitio.",
      "tools.elevenlabs.tag": "Voz",
      "tools.elevenlabs.role": "La voz de mis vídeos y directos. Yo escribo el texto; él lo convierte en el audio final.",
      "identity.title": "Mi identidad",
      "identity.lead": "Todo mi sistema visual son dos colores: uno para la superficie y otro para la señal. Lo demás se deriva de ellos. Haz clic en un HEX para copiarlo.",
      "identity.palette.title": "Paleta",
      "identity.black.desc": "Mi fondo, las superficies oscuras y el texto sobre dorado.",
      "identity.gold.desc": "Mi acento: texto sobre oscuro, líneas finas y estados de interacción.",
      "identity.copy": "Copiar HEX",
      "identity.contrast": "Dorado sobre negro ≈ 15:1 — WCAG AAA para texto normal. La pareja inversa funciona igual de bien.",
      "identity.assets.title": "Mis assets",
      "identity.sign": "Símbolo",
      "identity.sign.note": "Mi símbolo para avatares, favicons y tamaños pequeños. Mínimo: 24 px.",
      "identity.word": "Logotipo",
      "identity.word.note": "Mi firma horizontal. Ancho mínimo: 96 px; área de respeto ≥ 25%.",
      "identity.type": "Tipografía",
      "identity.type.note": "Wix Madefor Text · WOFF2 para web, TTF para escritorio · SIL OFL 1.1.",
      "identity.rules.title": "Cómo lo uso",
      "identity.rules.lead": "Un resumen de mis README. La fuente de verdad son los archivos LICENSE.",
      "identity.rules.color.title": "Colores",
      "identity.rules.color.desc": "Solo dos colores. Líneas finas: dorado al 15%; divisores: 30%. En mi sistema no hay un tercer color.",
      "identity.rules.logo.title": "Logotipo",
      "identity.rules.logo.desc": "No estiro, recoloreo ni añado efectos a mi marca. Área de respeto ≥ 25% de la altura del símbolo; símbolo ≥ 24 px, logotipo ≥ 96 px.",
      "identity.rules.font.title": "Tipografía",
      "identity.rules.font.desc": "Una tipografía para todo: Wix Madefor Text. Pesos fijos: 500 / 700 / 800. WOFF2 para web, TTF para escritorio. SIL OFL 1.1.",
      "identity.rules.name.title": "Nombre",
      "identity.rules.name.desc": "Mi nombre va siempre en mayúsculas: RAOLI. Minúsculas solo en identificadores de código. Sin abreviaturas ni cambios de caja. RAOLI™ es mi marca de derecho común.",
      "channels.title": "Dónde encontrarme",
      "channels.lead": "Seis sitios donde publico. Cada uno tiene su formato: no publico lo mismo en todas partes.",
      "channels.catalog.title": "Mis plataformas",
      "channels.website": "Sitio web",
      "channels.website.desc": "Este sitio en GitHub Pages es mi hub: proyectos, materiales y todos los enlaces actuales.",
      "channels.tiktok.desc": "Mis vídeos verticales cortos: clips, tesis, experimentos.",
      "channels.telegram.desc": "Mis notas y anuncios. Texto sin algoritmos: publico cuando tengo algo que decir.",
      "channels.twitch.desc": "Mis directos: trabajo en vivo y hablo con el chat.",
      "channels.youtube.desc": "Mis vídeos largos: episodios completos y análisis.",
      "channels.support": "Apoyarme",
      "channels.support.desc": "DonationAlerts: si quieres apoyar mi producción directamente, es por aquí.",
      "channels.tag.hub": "Hub",
      "channels.tag.shorts": "Cortos",
      "channels.tag.text": "Texto",
      "channels.tag.live": "Directo",
      "channels.tag.long": "Formato largo",
      "channels.tag.support": "Apoyo",
      "channels.contact.title": "Contacto",
      "channels.contact.desc": "Colaboraciones, ideas o simplemente hablar: escríbeme por Telegram. Ahí respondo más rápido."
    },
    de: {
      "skip": "Zum Inhalt springen",
      "nav.aria": "Hauptnavigation",
      "nav.home": "Start",
      "nav.stack": "Stack",
      "nav.identity": "Identität",
      "nav.channels": "Kanäle",
      "brand.home": "RAOLI — Startseite",
      "lang.aria": "Sprache wählen",
      "theme.invert": "Thema invertieren",
      "theme.restore": "Thema zurücksetzen",
      "footer.nav.aria": "Footer-Navigation",
      "footer.legal.aria": "Lizenzen",
      "footer.note": "RAOLI™ ist meine persönliche Common-Law-Marke. Assets sind pro Verzeichnis lizenziert; für kommerzielle Nutzung schreib mir zuerst.",
      "footer.top": "Nach oben",
      "copy.done": "Kopiert:",
      "copy.error": "Kopieren fehlgeschlagen",
      "title.home": "RAOLI — Solo-Creator & KI-Orchestrator",
      "title.stack": "RAOLI — Mein Arbeits-Stack",
      "title.identity": "RAOLI — Meine Identität",
      "title.channels": "RAOLI — Wo du mich findest",
      "hero.eyebrow": "Solo-Creator & KI-Orchestrator",
      "hero.lead": "Ich mache Content mit Sprachmodellen: Recherche, Skripte, Stimme und Veröffentlichung — alles allein. Ich prüfe jede Veröffentlichung selbst, bevor sie rausgeht. Meine Optik folgt einem strengen System: zwei Farben, eine Schrift, nichts Überflüssiges.",
      "hero.cta.stack": "Meinen Stack ansehen",
      "hero.cta.focus": "So arbeite ich",
      "hero.sign": "Mein Symbol · RAOLI-sign.svg",
      "hero.meta.tokens": "Markenfarben",
      "hero.meta.tools": "Werkzeuge im Stack",
      "hero.meta.channels": "Wo ich veröffentliche",
      "hero.meta.langs": "Sprachen der Website",
      "focus.title": "Was ich mache",
      "focus.lead": "Drei Richtungen, eine Person. Ich bringe jede Aufgabe bis zur Veröffentlichung — nicht bis zu einem Ordner voller Entwürfe.",
      "focus.ai.title": "KI-Orchestrierung",
      "focus.ai.desc": "Ich wähle das Modell für jede Aufgabe selbst und baue die Prompt-Ketten. Gemini sucht Fakten, DeepSeek hilft bei Struktur und Logik, Qwen übersetzt. Das letzte Wort habe immer ich.",
      "focus.content.title": "Videos, Streams, Notizen",
      "focus.content.desc": "Ich schreibe die Skripte, vertone sie mit ElevenLabs und schneide selbst. Kurze Videos gehen zu TikTok, lange zu YouTube, Livestreams zu Twitch, Notizen zu Telegram. Den Plan mache ich selbst.",
      "focus.brand.title": "Meine visuelle Disziplin",
      "focus.brand.desc": "Zwei Farben, eine Schrift, ein Symbol — auf meinem Avatar, in meinen Videos und auf dieser Website. Ich habe die Regeln in einem Brand-Kit festgehalten, damit nichts ausufert.",
      "sections.title": "Bereiche der Website",
      "sections.lead": "Drei Seiten über mich: womit ich arbeite, wie es aussieht und wo du mich findest.",
      "sections.stack.desc": "Die fünf Werkzeuge, die ich täglich nutze, und mein Weg von der Idee zur Veröffentlichung.",
      "sections.identity.desc": "Meine zwei Farben, meine Schrift, mein Symbol und die Regeln, an die ich mich halte.",
      "sections.channels.desc": "Sechs Orte, an denen ich veröffentliche. Jeder hat sein eigenes Format und seine Aufgabe.",
      "quick.title": "Schnellzugriff",
      "tools.title": "Mein Arbeits-Stack",
      "tools.lead": "Fünf Werkzeuge, jedes mit eigener Rolle. Jeden Schritt meiner Pipeline erledigt das Werkzeug, das es am besten kann.",
      "tools.grid.title": "Werkzeuge",
      "tools.pipe": "Meine Pipeline",
      "tools.pipe.1": "Recherche",
      "tools.pipe.2": "Skript & Code",
      "tools.pipe.3": "Stimme",
      "tools.pipe.4": "Veröffentlichung",
      "tools.pipe.1.desc": "Ich sammle Fakten, Quellen und Referenzen. Dabei hilft mir Gemini.",
      "tools.pipe.2.desc": "Struktur und Entwürfe mache ich mit DeepSeek; Code und Automatisierung leben in VS Code.",
      "tools.pipe.3.desc": "ElevenLabs gibt meiner Narration die Stimme; Qwen übersetzt und passt sie an.",
      "tools.pipe.4.desc": "Ich veröffentliche selbst, nach meinem eigenen Plan: TikTok, YouTube, Twitch und Telegram.",
      "tools.note": "Die Werkzeuge sind nicht austauschbar: Jeder Schritt hat sein Werkzeug, und ich prüfe jede Veröffentlichung persönlich, bevor sie rausgeht.",
      "tools.open": "Werkzeug öffnen",
      "tools.vscode.tag": "Editor",
      "tools.vscode.role": "Hier schreibe ich Skripte, Automatisierung und diese Website selbst. Ein Fenster für Text und Code.",
      "tools.deepseek.tag": "Reasoning",
      "tools.deepseek.role": "Mein Hauptmodell für Skripte: Es verarbeitet langen Kontext und hilft mir, die Logik einer Folge aufzubauen.",
      "tools.gemini.tag": "Recherche",
      "tools.gemini.role": "Mein Scout: Fakten, Quellen und visuelle Referenzen, bevor ich mich ans Schreiben setze.",
      "tools.qwen.tag": "Übersetzung",
      "tools.qwen.role": "Übersetzt meine Skripte und hilft, sie an die sieben Sprachen dieser Website anzupassen.",
      "tools.elevenlabs.tag": "Stimme",
      "tools.elevenlabs.role": "Die Stimme meiner Videos und Streams. Ich schreibe den Text; daraus wird das finale Audio.",
      "identity.title": "Meine Identität",
      "identity.lead": "Mein gesamtes visuelles System besteht aus zwei Farben: eine für die Fläche, eine für das Signal. Alles andere leitet sich daraus ab. Klick auf einen HEX-Wert kopiert ihn.",
      "identity.palette.title": "Palette",
      "identity.black.desc": "Mein Hintergrund, dunkle Flächen und Text auf Gold.",
      "identity.gold.desc": "Mein Akzent: Text auf Dunkel, Haarlinien und Interaktionszustände.",
      "identity.copy": "HEX kopieren",
      "identity.contrast": "Gold auf Schwarz ≈ 15:1 — WCAG AAA für normalen Text. Die umgekehrte Paarung funktioniert genauso gut.",
      "identity.assets.title": "Meine Assets",
      "identity.sign": "Symbol",
      "identity.sign.note": "Mein Symbol für Avatare, Favicons und kleine Platzierungen. Mindestgröße: 24 px.",
      "identity.word": "Wortmarke",
      "identity.word.note": "Meine horizontale Signatur. Mindestbreite: 96 px; Schutzzone ≥ 25%.",
      "identity.type": "Schrift",
      "identity.type.note": "Wix Madefor Text · WOFF2 fürs Web, TTF für Desktop · SIL OFL 1.1.",
      "identity.rules.title": "Wie ich es nutze",
      "identity.rules.lead": "Eine Kurzfassung meiner READMEs. Maßgeblich sind die LICENSE-Dateien.",
      "identity.rules.color.title": "Farben",
      "identity.rules.color.desc": "Nur zwei Farben. Haarlinien: Gold 15%; Trenner: 30%. Eine dritte Farbe gibt es in meinem System nicht.",
      "identity.rules.logo.title": "Wortmarke",
      "identity.rules.logo.desc": "Ich zerre, verfärbe oder verziere mein Zeichen nicht. Schutzzone ≥ 25% der Symbolhöhe; Symbol ≥ 24 px, Wortmarke ≥ 96 px.",
      "identity.rules.font.title": "Schrift",
      "identity.rules.font.desc": "Eine Schrift für alles: Wix Madefor Text. Feste Schnitte: 500 / 700 / 800. WOFF2 fürs Web, TTF für Desktop. SIL OFL 1.1.",
      "identity.rules.name.title": "Name",
      "identity.rules.name.desc": "Mein Name immer in Großbuchstaben: RAOLI. Kleinbuchstaben nur in Code-Bezeichnern. Keine Abkürzungen, kein Re-Casing. RAOLI™ ist meine Common-Law-Marke.",
      "channels.title": "Wo du mich findest",
      "channels.lead": "Sechs Orte, an denen ich veröffentliche. Jeder hat sein eigenes Format — ich poste nicht überall dasselbe.",
      "channels.catalog.title": "Meine Plattformen",
      "channels.website": "Website",
      "channels.website.desc": "Diese GitHub-Pages-Website ist mein Hub: Projekte, Materialien und alle aktuellen Links.",
      "channels.tiktok.desc": "Meine kurzen Vertikalvideos: Clips, Thesen, Experimente.",
      "channels.telegram.desc": "Meine Notizen und Ankündigungen. Text ohne Algorithmen — ich poste, wenn ich etwas zu sagen habe.",
      "channels.twitch.desc": "Meine Livestreams: Ich arbeite live und rede mit dem Chat.",
      "channels.youtube.desc": "Meine Langformat-Videos: ganze Folgen und Analysen.",
      "channels.support": "Mich unterstützen",
      "channels.support.desc": "DonationAlerts: Wenn du meine Produktion direkt unterstützen willst, geht das hier.",
      "channels.tag.hub": "Hub",
      "channels.tag.shorts": "Shorts",
      "channels.tag.text": "Text",
      "channels.tag.live": "Live",
      "channels.tag.long": "Langformat",
      "channels.tag.support": "Support",
      "channels.contact.title": "Kontakt",
      "channels.contact.desc": "Kollaborationen, Ideen oder einfach reden — schreib mir auf Telegram. Dort antworte ich am schnellsten."
    },
    fr: {
      "skip": "Aller au contenu",
      "nav.aria": "Navigation principale",
      "nav.home": "Accueil",
      "nav.stack": "Stack",
      "nav.identity": "Identité",
      "nav.channels": "Canaux",
      "brand.home": "RAOLI — Page d'accueil",
      "lang.aria": "Choisir la langue",
      "theme.invert": "Inverser le thème",
      "theme.restore": "Rétablir le thème",
      "footer.nav.aria": "Navigation de pied de page",
      "footer.legal.aria": "Licences",
      "footer.note": "RAOLI™ est ma marque personnelle de common law. Les assets sont sous licence par dossier ; pour un usage commercial, écris-moi d'abord.",
      "footer.top": "Haut de page",
      "copy.done": "Copié :",
      "copy.error": "Échec de la copie",
      "title.home": "RAOLI — Créateur solo & orchestrateur IA",
      "title.stack": "RAOLI — Mon stack de travail",
      "title.identity": "RAOLI — Mon identité",
      "title.channels": "RAOLI — Où me trouver",
      "hero.eyebrow": "Créateur solo & orchestrateur IA",
      "hero.lead": "Je fais du contenu avec des modèles de langage : recherche, scripts, voix et publication, tout est fait par moi. Je vérifie chaque sortie de mes propres yeux avant de publier. Mon identité visuelle suit un système strict : deux couleurs, une typographie, rien de superflu.",
      "hero.cta.stack": "Voir mon stack",
      "hero.cta.focus": "Ma méthode",
      "hero.sign": "Mon symbole · RAOLI-sign.svg",
      "hero.meta.tokens": "Couleurs de marque",
      "hero.meta.tools": "Outils dans mon stack",
      "hero.meta.channels": "Où je publie",
      "hero.meta.langs": "Langues du site",
      "focus.title": "Ce que je fais",
      "focus.lead": "Trois directions, une seule personne. Je mène chaque tâche jusqu'à la publication, pas jusqu'à un dossier de brouillons.",
      "focus.ai.title": "Orchestration IA",
      "focus.ai.desc": "Je choisis moi-même le modèle pour chaque tâche et je construis les chaînes de prompts. Gemini cherche les faits, DeepSeek aide pour la structure et la logique, Qwen traduit. Le dernier mot est toujours pour moi.",
      "focus.content.title": "Vidéos, streams, notes",
      "focus.content.desc": "J'écris les scripts, je les enregistre avec ElevenLabs et je fais le montage. Les vidéos courtes vont sur TikTok, les longues sur YouTube, les lives sur Twitch, les notes sur Telegram. Je tiens le calendrier moi-même.",
      "focus.brand.title": "Ma discipline visuelle",
      "focus.brand.desc": "Deux couleurs, une typographie, un symbole — sur mon avatar, dans mes vidéos et sur ce site. J'ai écrit les règles dans un kit de marque pour que rien ne dérive.",
      "sections.title": "Sections du site",
      "sections.lead": "Trois pages sur moi : avec quoi je travaille, à quoi ça ressemble et où me trouver.",
      "sections.stack.desc": "Les cinq outils que j'utilise chaque jour et mon chemin de l'idée à la publication.",
      "sections.identity.desc": "Mes deux couleurs, ma typographie, mon symbole et les règles que je suis pour les utiliser.",
      "sections.channels.desc": "Six endroits où je publie. Chacun a son format et son rôle.",
      "quick.title": "Accès rapide",
      "tools.title": "Mon stack de travail",
      "tools.lead": "Cinq outils, chacun avec son rôle. Chaque étape de mon pipeline est faite par l'outil qui la fait le mieux.",
      "tools.grid.title": "Outils",
      "tools.pipe": "Mon pipeline",
      "tools.pipe.1": "Recherche",
      "tools.pipe.2": "Script & code",
      "tools.pipe.3": "Voix",
      "tools.pipe.4": "Publication",
      "tools.pipe.1.desc": "Je rassemble faits, sources et références. Gemini m'aide ici.",
      "tools.pipe.2.desc": "Je construis la structure et les brouillons avec DeepSeek ; le code et l'automatisation vivent dans VS Code.",
      "tools.pipe.3.desc": "ElevenLabs donne la voix à ma narration ; Qwen la traduit et l'adapte.",
      "tools.pipe.4.desc": "Je publie moi-même, à mon rythme : TikTok, YouTube, Twitch et Telegram.",
      "tools.note": "Les outils ne sont pas interchangeables : chaque étape a son outil, et je vérifie personnellement chaque sortie avant publication.",
      "tools.open": "Ouvrir l'outil",
      "tools.vscode.tag": "Éditeur",
      "tools.vscode.role": "C'est là que j'écris mes scripts, mon automatisation et ce site lui-même. Une seule fenêtre pour le texte et le code.",
      "tools.deepseek.tag": "Raisonnement",
      "tools.deepseek.role": "Mon modèle principal pour les scripts : il digère les longs contextes et m'aide à structurer la logique d'un épisode.",
      "tools.gemini.tag": "Recherche",
      "tools.gemini.role": "Mon éclaireur : faits, sources et références visuelles avant de m'asseoir pour écrire.",
      "tools.qwen.tag": "Traduction",
      "tools.qwen.role": "Traduit mes scripts et m'aide à les adapter aux sept langues de ce site.",
      "tools.elevenlabs.tag": "Voix",
      "tools.elevenlabs.role": "La voix de mes vidéos et de mes streams. J'écris le texte ; il en fait l'audio final.",
      "identity.title": "Mon identité",
      "identity.lead": "Tout mon système visuel tient en deux couleurs : une pour la surface, une pour le signal. Le reste en dérive. Clique sur un HEX pour le copier.",
      "identity.palette.title": "Palette",
      "identity.black.desc": "Mon fond, les surfaces sombres et le texte sur doré.",
      "identity.gold.desc": "Mon accent : texte sur sombre, filets et états d'interaction.",
      "identity.copy": "Copier le HEX",
      "identity.contrast": "Doré sur noir ≈ 15:1 — WCAG AAA pour le texte courant. La paire inversée fonctionne tout aussi bien.",
      "identity.assets.title": "Mes assets",
      "identity.sign": "Symbole",
      "identity.sign.note": "Mon symbole pour les avatars, favicons et petits formats. Taille minimale : 24 px.",
      "identity.word": "Logotype",
      "identity.word.note": "Ma signature horizontale. Largeur minimale : 96 px ; zone de protection ≥ 25%.",
      "identity.type": "Typographie",
      "identity.type.note": "Wix Madefor Text · WOFF2 pour le web, TTF pour le desktop · SIL OFL 1.1.",
      "identity.rules.title": "Comment je l'utilise",
      "identity.rules.lead": "Un résumé de mes README. Les fichiers LICENSE font foi.",
      "identity.rules.color.title": "Couleurs",
      "identity.rules.color.desc": "Deux couleurs seulement. Filets : doré 15% ; séparateurs : 30%. Il n'y a pas de troisième couleur dans mon système.",
      "identity.rules.logo.title": "Logotype",
      "identity.rules.logo.desc": "Je n'étire, ne recolore et n'ajoute aucun effet à ma marque. Zone de protection ≥ 25% de la hauteur du symbole ; symbole ≥ 24 px, logotype ≥ 96 px.",
      "identity.rules.font.title": "Typographie",
      "identity.rules.font.desc": "Une typographie pour tout : Wix Madefor Text. Graisses fixes : 500 / 700 / 800. WOFF2 pour le web, TTF pour le desktop. SIL OFL 1.1.",
      "identity.rules.name.title": "Nom",
      "identity.rules.name.desc": "Mon nom toujours en capitales : RAOLI. Minuscules uniquement dans le code. Ni abréviations ni recasse. RAOLI™ est ma marque de common law.",
      "channels.title": "Où me trouver",
      "channels.lead": "Six endroits où je publie. Chacun a son format — je ne poste pas la même chose partout.",
      "channels.catalog.title": "Mes plateformes",
      "channels.website": "Site web",
      "channels.website.desc": "Ce site sur GitHub Pages est mon hub : projets, ressources et tous les liens à jour.",
      "channels.tiktok.desc": "Mes vidéos verticales courtes : clips, thèses, expérimentations.",
      "channels.telegram.desc": "Mes notes et annonces. Du texte sans algorithmes — je publie quand j'ai quelque chose à dire.",
      "channels.twitch.desc": "Mes lives : je travaille en direct et je discute avec le chat.",
      "channels.youtube.desc": "Mes vidéos longues : épisodes complets et analyses.",
      "channels.support": "Me soutenir",
      "channels.support.desc": "DonationAlerts : si tu veux soutenir ma production directement, c'est par ici.",
      "channels.tag.hub": "Hub",
      "channels.tag.shorts": "Shorts",
      "channels.tag.text": "Texte",
      "channels.tag.live": "Live",
      "channels.tag.long": "Format long",
      "channels.tag.support": "Soutien",
      "channels.contact.title": "Me contacter",
      "channels.contact.desc": "Collaborations, idées ou juste envie de discuter — écris-moi sur Telegram. C'est là que je réponds le plus vite."
    },
    it: {
      "skip": "Vai al contenuto",
      "nav.aria": "Navigazione principale",
      "nav.home": "Home",
      "nav.stack": "Stack",
      "nav.identity": "Identità",
      "nav.channels": "Canali",
      "brand.home": "RAOLI — Pagina iniziale",
      "lang.aria": "Seleziona la lingua",
      "theme.invert": "Inverti tema",
      "theme.restore": "Ripristina tema",
      "footer.nav.aria": "Navigazione a piè di pagina",
      "footer.legal.aria": "Licenze",
      "footer.note": "RAOLI™ è il mio marchio personale di common law. Gli asset sono licenziati per cartella; per l'uso commerciale scrivimi prima.",
      "footer.top": "Torna su",
      "copy.done": "Copiato:",
      "copy.error": "Copia non riuscita",
      "title.home": "RAOLI — Creator solista e orchestratore AI",
      "title.stack": "RAOLI — Il mio stack di lavoro",
      "title.identity": "RAOLI — La mia identità",
      "title.channels": "RAOLI — Dove trovarmi",
      "hero.eyebrow": "Creator solista e orchestratore AI",
      "hero.lead": "Faccio contenuti con i modelli linguistici: ricerca, copioni, voce e pubblicazione, tutto da solo. Controllo ogni uscita con i miei occhi prima di pubblicarla. Il mio visual segue un sistema rigoroso: due colori, un carattere, niente di superfluo.",
      "hero.cta.stack": "Guarda il mio stack",
      "hero.cta.focus": "Come lavoro",
      "hero.sign": "Il mio simbolo · RAOLI-sign.svg",
      "hero.meta.tokens": "Colori del brand",
      "hero.meta.tools": "Strumenti nel mio stack",
      "hero.meta.channels": "Dove pubblico",
      "hero.meta.langs": "Lingue del sito",
      "focus.title": "Cosa faccio",
      "focus.lead": "Tre direzioni, una persona sola. Porto ogni compito fino alla pubblicazione, non fino a una cartella di bozze.",
      "focus.ai.title": "Orchestrazione AI",
      "focus.ai.desc": "Scelgo io il modello per ogni compito e costruisco le catene di prompt. Gemini cerca i fatti, DeepSeek aiuta con struttura e logica, Qwen traduce. L'ultima parola spetta sempre a me.",
      "focus.content.title": "Video, live, note",
      "focus.content.desc": "Scrivo i copioni, genero la voce con ElevenLabs e monto da solo. I video brevi vanno su TikTok, quelli lunghi su YouTube, le live su Twitch, le note su Telegram. Il calendario lo gestisco io.",
      "focus.brand.title": "La mia disciplina visiva",
      "focus.brand.desc": "Due colori, un carattere, un simbolo: sul mio avatar, nei miei video e su questo sito. Ho messo le regole in un brand kit perché niente sfugga di mano.",
      "sections.title": "Sezioni del sito",
      "sections.lead": "Tre pagine su di me: con cosa lavoro, come si presenta e dove trovarmi.",
      "sections.stack.desc": "I cinque strumenti che uso ogni giorno e il mio percorso dall'idea alla pubblicazione.",
      "sections.identity.desc": "I miei due colori, il mio carattere, il mio simbolo e le regole che seguo per usarli.",
      "sections.channels.desc": "Sei posti dove pubblico. Ognuno ha il suo formato e il suo ruolo.",
      "quick.title": "Link rapidi",
      "tools.title": "Il mio stack di lavoro",
      "tools.lead": "Cinque strumenti, ognuno con il suo ruolo. Ogni passo della mia pipeline lo fa lo strumento che lo sa fare meglio.",
      "tools.grid.title": "Strumenti",
      "tools.pipe": "La mia pipeline",
      "tools.pipe.1": "Ricerca",
      "tools.pipe.2": "Copione e codice",
      "tools.pipe.3": "Voce",
      "tools.pipe.4": "Pubblicazione",
      "tools.pipe.1.desc": "Raccolgo fatti, fonti e riferimenti. Qui mi aiuta Gemini.",
      "tools.pipe.2.desc": "Struttura e bozze le costruisco con DeepSeek; codice e automazione stanno in VS Code.",
      "tools.pipe.3.desc": "ElevenLabs dà la voce alla mia narrazione; Qwen la traduce e la adatta.",
      "tools.pipe.4.desc": "Pubblico da solo, con i miei tempi: TikTok, YouTube, Twitch e Telegram.",
      "tools.note": "Gli strumenti non sono intercambiabili: ogni passo ha il suo strumento e controllo personalmente ogni uscita prima di pubblicarla.",
      "tools.open": "Apri strumento",
      "tools.vscode.tag": "Editor",
      "tools.vscode.role": "Qui scrivo copioni, automazione e questo stesso sito. Un'unica finestra per testo e codice.",
      "tools.deepseek.tag": "Ragionamento",
      "tools.deepseek.role": "Il mio modello principale per i copioni: digerisce contesti lunghi e mi aiuta a strutturare la logica di un episodio.",
      "tools.gemini.tag": "Ricerca",
      "tools.gemini.role": "Il mio esploratore: fatti, fonti e riferimenti visivi prima di mettermi a scrivere.",
      "tools.qwen.tag": "Traduzione",
      "tools.qwen.role": "Traduce i miei copioni e mi aiuta ad adattarli alle sette lingue di questo sito.",
      "tools.elevenlabs.tag": "Voce",
      "tools.elevenlabs.role": "La voce dei miei video e delle mie live. Io scrivo il testo; lui lo trasforma nell'audio finale.",
      "identity.title": "La mia identità",
      "identity.lead": "Tutto il mio sistema visivo è due colori: uno per la superficie, uno per il segnale. Il resto deriva da loro. Clicca un HEX per copiarlo.",
      "identity.palette.title": "Palette",
      "identity.black.desc": "Il mio sfondo, le superfici scure e il testo sull'oro.",
      "identity.gold.desc": "Il mio accento: testo su scuro, linee sottili e stati di interazione.",
      "identity.copy": "Copia HEX",
      "identity.contrast": "Oro su nero ≈ 15:1 — WCAG AAA per testo normale. La coppia inversa funziona altrettanto bene.",
      "identity.assets.title": "I miei asset",
      "identity.sign": "Simbolo",
      "identity.sign.note": "Il mio simbolo per avatar, favicon e formati piccoli. Dimensione minima: 24 px.",
      "identity.word": "Logotipo",
      "identity.word.note": "La mia firma orizzontale. Larghezza minima: 96 px; area di rispetto ≥ 25%.",
      "identity.type": "Carattere",
      "identity.type.note": "Wix Madefor Text · WOFF2 per il web, TTF per desktop · SIL OFL 1.1.",
      "identity.rules.title": "Come lo uso",
      "identity.rules.lead": "Un riassunto dei miei README. I file LICENSE sono la fonte ufficiale.",
      "identity.rules.color.title": "Colori",
      "identity.rules.color.desc": "Solo due colori. Linee sottili: oro 15%; divisori: 30%. Nel mio sistema non esiste un terzo colore.",
      "identity.rules.logo.title": "Logotipo",
      "identity.rules.logo.desc": "Non stiro, non ricoloro e non aggiungo effetti al mio marchio. Area di rispetto ≥ 25% dell'altezza del simbolo; simbolo ≥ 24 px, logotipo ≥ 96 px.",
      "identity.rules.font.title": "Carattere",
      "identity.rules.font.desc": "Un carattere per tutto: Wix Madefor Text. Pesi fissi: 500 / 700 / 800. WOFF2 per il web, TTF per desktop. SIL OFL 1.1.",
      "identity.rules.name.title": "Nome",
      "identity.rules.name.desc": "Il mio nome sempre maiuscolo: RAOLI. Minuscolo solo negli identificatori di codice. Niente abbreviazioni o cambi di caso. RAOLI™ è il mio marchio di common law.",
      "channels.title": "Dove trovarmi",
      "channels.lead": "Sei posti dove pubblico. Ognuno ha il suo formato: non pubblico la stessa cosa ovunque.",
      "channels.catalog.title": "Le mie piattaforme",
      "channels.website": "Sito web",
      "channels.website.desc": "Questo sito su GitHub Pages è il mio hub: progetti, materiali e tutti i link aggiornati.",
      "channels.tiktok.desc": "I miei video verticali brevi: clip, tesi, esperimenti.",
      "channels.telegram.desc": "Le mie note e i miei annunci. Testo senza algoritmi: pubblico quando ho qualcosa da dire.",
      "channels.twitch.desc": "Le mie live: lavoro in diretta e parlo con la chat.",
      "channels.youtube.desc": "I miei video lunghi: episodi completi e approfondimenti.",
      "channels.support": "Sostienimi",
      "channels.support.desc": "DonationAlerts: se vuoi sostenere direttamente la mia produzione, si passa di qui.",
      "channels.tag.hub": "Hub",
      "channels.tag.shorts": "Short",
      "channels.tag.text": "Testo",
      "channels.tag.live": "Live",
      "channels.tag.long": "Formato lungo",
      "channels.tag.support": "Supporto",
      "channels.contact.title": "Contattami",
      "channels.contact.desc": "Collaborazioni, idee o solo voglia di parlare: scrivimi su Telegram. È lì che rispondo più in fretta."
    },
    zh: {
      "skip": "跳到主要内容",
      "nav.aria": "主导航",
      "nav.home": "首页",
      "nav.stack": "工具栈",
      "nav.identity": "品牌识别",
      "nav.channels": "频道",
      "brand.home": "RAOLI — 主页",
      "lang.aria": "选择语言",
      "theme.invert": "反色主题",
      "theme.restore": "恢复主题",
      "footer.nav.aria": "页脚导航",
      "footer.legal.aria": "许可证",
      "footer.note": "RAOLI™ 是我个人的普通法商标。素材按目录分别授权；商业使用请先联系我。",
      "footer.top": "回到顶部",
      "copy.done": "已复制：",
      "copy.error": "复制失败",
      "title.home": "RAOLI — 独立创作者与 AI 编排师",
      "title.stack": "RAOLI — 我的工具栈",
      "title.identity": "RAOLI — 我的品牌识别",
      "title.channels": "RAOLI — 在哪里找到我",
      "hero.eyebrow": "独立创作者 · AI 编排师",
      "hero.lead": "我一个人用语言模型做内容：调研、脚本、配音、发布，全部亲力亲为。每次发布前我都亲自过目。视觉遵守一套严格系统：两种颜色、一款字体，没有多余。",
      "hero.cta.stack": "查看我的工具栈",
      "hero.cta.focus": "我的工作方式",
      "hero.sign": "我的标志 · RAOLI-sign.svg",
      "hero.meta.tokens": "品牌颜色",
      "hero.meta.tools": "栈内工具",
      "hero.meta.channels": "我发布的平台",
      "hero.meta.langs": "网站语言",
      "focus.title": "我在做什么",
      "focus.lead": "三个方向，一个人。每件事我都做到发布为止，而不是停在草稿箱。",
      "focus.ai.title": "AI 编排",
      "focus.ai.desc": "我自己为每项任务挑模型、搭提示词链。Gemini 查事实，DeepSeek 管结构和逻辑，Qwen 做翻译。最后拍板的永远是我。",
      "focus.content.title": "视频、直播与笔记",
      "focus.content.desc": "我写脚本，用 ElevenLabs 配音，自己剪辑。短视频发 TikTok，长视频发 YouTube，直播在 Twitch，笔记在 Telegram。日程我自己排。",
      "focus.brand.title": "我的视觉纪律",
      "focus.brand.desc": "两种颜色、一款字体、一个标志——头像、视频和这个网站都一样。我把规则写进品牌包，防止走样。",
      "sections.title": "网站栏目",
      "sections.lead": "三个页面介绍我：用什么工作、长什么样、在哪里找到我。",
      "sections.stack.desc": "我每天用的五款工具，以及从想法到发布的完整路径。",
      "sections.identity.desc": "我的两个颜色、字体、标志，以及我遵守的使用规则。",
      "sections.channels.desc": "我发布内容的六个平台，各有格式、各有分工。",
      "quick.title": "快速入口",
      "tools.title": "我的工具栈",
      "tools.lead": "五款工具，各司其职。流水线的每一步都交给最擅长它的那款工具。",
      "tools.grid.title": "工具",
      "tools.pipe": "我的流水线",
      "tools.pipe.1": "调研",
      "tools.pipe.2": "脚本与代码",
      "tools.pipe.3": "配音",
      "tools.pipe.4": "发布",
      "tools.pipe.1.desc": "我收集事实、来源与参考，Gemini 在这一步帮我。",
      "tools.pipe.2.desc": "结构和草稿用 DeepSeek 完成；代码和自动化都在 VS Code 里。",
      "tools.pipe.3.desc": "ElevenLabs 为我的旁白配音；Qwen 负责翻译和适配。",
      "tools.pipe.4.desc": "我按自己的日程亲自发布：TikTok、YouTube、Twitch 和 Telegram。",
      "tools.note": "工具不可互换：每一步都有专属工具，每次发布前我都亲自检查。",
      "tools.open": "打开工具",
      "tools.vscode.tag": "编辑器",
      "tools.vscode.role": "我在这里写脚本、自动化，还有这个网站本身。文本和代码共用一个窗口。",
      "tools.deepseek.tag": "推理",
      "tools.deepseek.role": "我写脚本的主力模型：消化长上下文，帮我理清一集节目的逻辑。",
      "tools.gemini.tag": "调研",
      "tools.gemini.role": "我的侦察兵：动笔之前，先帮我找事实、来源和视觉参考。",
      "tools.qwen.tag": "翻译",
      "tools.qwen.role": "翻译我的脚本，并帮我适配这个网站的七种语言。",
      "tools.elevenlabs.tag": "配音",
      "tools.elevenlabs.role": "我的视频和直播的声音。我写文字，它变成最终音频。",
      "identity.title": "我的品牌识别",
      "identity.lead": "我的整套视觉系统就是两个颜色：一个做底，一个做信号，其余全部由此派生。点击 HEX 即可复制。",
      "identity.palette.title": "色板",
      "identity.black.desc": "我的背景、深色界面，以及金色上的文字。",
      "identity.gold.desc": "我的强调色：深色上的文字、细线和交互状态。",
      "identity.copy": "复制 HEX",
      "identity.contrast": "黑底金字约 15:1，正文达到 WCAG AAA。反色组合同样好用。",
      "identity.assets.title": "我的素材",
      "identity.sign": "标志",
      "identity.sign.note": "我的标志，用于头像、favicon 和小尺寸场景。最小 24 px。",
      "identity.word": "字标",
      "identity.word.note": "我的横版署名。最小宽度 96 px，留白 ≥ 25%。",
      "identity.type": "字体",
      "identity.type.note": "Wix Madefor Text · 网页用 WOFF2，桌面用 TTF · SIL OFL 1.1。",
      "identity.rules.title": "我的使用规则",
      "identity.rules.lead": "摘自我的 README，完整规则以 LICENSE 文件为准。",
      "identity.rules.color.title": "颜色",
      "identity.rules.color.desc": "只有两个颜色。细线用金色 15%，分隔线 30%。我的系统里没有第三种颜色。",
      "identity.rules.logo.title": "标志",
      "identity.rules.logo.desc": "我不拉伸、不改色、不加特效。留白 ≥ 标志高度的 25%；标志 ≥ 24 px，字标 ≥ 96 px。",
      "identity.rules.font.title": "字体",
      "identity.rules.font.desc": "全部只用一款字体：Wix Madefor Text。字重固定 500 / 700 / 800。网页用 WOFF2，桌面用 TTF。SIL OFL 1.1。",
      "identity.rules.name.title": "名称",
      "identity.rules.name.desc": "我的名字永远全大写：RAOLI。只有代码标识符用小写。不缩写、不改大小写。RAOLI™ 是我的普通法商标。",
      "channels.title": "在哪里找到我",
      "channels.lead": "我发布内容的六个平台，各有格式——我不会到处发同样的东西。",
      "channels.catalog.title": "我的平台",
      "channels.website": "网站",
      "channels.website.desc": "这个 GitHub Pages 网站是我的主站：项目、资料和全部最新链接。",
      "channels.tiktok.desc": "我的竖屏短视频：片段、观点、实验。",
      "channels.telegram.desc": "我的笔记和公告。没有算法的纯文字——有话想说时才发。",
      "channels.twitch.desc": "我的直播：现场干活，和弹幕聊天。",
      "channels.youtube.desc": "我的长视频：完整节目与解析。",
      "channels.support": "支持我",
      "channels.support.desc": "DonationAlerts：想直接支持我的创作，就来这里。",
      "channels.tag.hub": "主站",
      "channels.tag.shorts": "短视频",
      "channels.tag.text": "文字",
      "channels.tag.live": "直播",
      "channels.tag.long": "长视频",
      "channels.tag.support": "支持",
      "channels.contact.title": "联系我",
      "channels.contact.desc": "合作、想法，或者只是想聊聊——都欢迎给我发 Telegram。我在那里回复最快。"
    }
  };

  const TITLE_KEYS = {
    home: "title.home",
    stack: "title.stack",
    identity: "title.identity",
    channels: "title.channels"
  };

  const DESC_KEYS = {
    home: "hero.lead",
    stack: "tools.lead",
    identity: "identity.lead",
    channels: "channels.lead"
  };

  const page = document.body.dataset.page || "home";
  const titleKey = TITLE_KEYS[page] || TITLE_KEYS.home;
  const descKey = DESC_KEYS[page] || DESC_KEYS.home;

  let currentLang = "en";
  let currentTheme = "default";

  const langSelect = document.getElementById("lang-select");
  const themeButtons = Array.from(document.querySelectorAll("[data-theme-toggle]"));
  const toast = document.getElementById("toast");
  const copyButtons = Array.from(document.querySelectorAll("[data-copy]"));
  let toastTimer;

  function normalizeLang(code) {
    return String(code || "").toLowerCase().split("-")[0];
  }

  function detectLanguage() {
    let stored = null;
    try {
      stored = localStorage.getItem(LANG_KEY);
    } catch (error) {
      void error;
    }
    if (stored && SUPPORTED.includes(stored)) {
      return stored;
    }
    const candidates = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "en"];
    for (const candidate of candidates) {
      const normalized = normalizeLang(candidate);
      if (SUPPORTED.includes(normalized)) {
        return normalized;
      }
    }
    return "en";
  }

  function t(key) {
    const dict = T[currentLang] || T.en;
    return dict[key] || T.en[key] || key;
  }

  function setMeta(selector, value) {
    const node = document.querySelector(selector);
    if (node) {
      node.setAttribute("content", value);
    }
  }

  function updateThemeUI() {
    const inverted = currentTheme === "inverted";
    themeButtons.forEach((button) => {
      button.setAttribute("aria-pressed", inverted ? "true" : "false");
      const label = button.querySelector("[data-theme-label]");
      if (label) {
        label.textContent = t(inverted ? "theme.restore" : "theme.invert");
      }
    });
  }

  function applyTheme(theme, persist) {
    currentTheme = theme === "inverted" ? "inverted" : "default";
    const inverted = currentTheme === "inverted";
    if (inverted) {
      document.documentElement.setAttribute("data-theme", "inverted");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    setMeta('meta[name="theme-color"]', inverted ? "#F7E596" : "#101010");
    setMeta('meta[name="color-scheme"]', inverted ? "light" : "dark");
    updateThemeUI();
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, currentTheme);
      } catch (error) {
        void error;
      }
    }
  }

  function readStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === "inverted" ? "inverted" : "default";
    } catch (error) {
      void error;
      return "default";
    }
  }

  function applyLanguage(lang) {
    currentLang = SUPPORTED.includes(lang) ? lang : "en";
    document.documentElement.lang = currentLang === "zh" ? "zh-Hans" : currentLang;
    document.documentElement.dataset.lang = currentLang;
    document.title = t(titleKey);
    setMeta('meta[name="description"]', t(descKey));
    setMeta('meta[property="og:title"]', t(titleKey));
    setMeta('meta[property="og:description"]', t(descKey));
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
      node.setAttribute("aria-label", t(node.dataset.i18nAriaLabel));
    });
    copyButtons.forEach((button) => {
      button.setAttribute("aria-label", `${t("identity.copy")} ${button.dataset.copy}`);
    });
    if (langSelect) {
      langSelect.value = currentLang;
    }
    updateThemeUI();
    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (error) {
      void error;
    }
  }

  function showToast(message) {
    if (!toast) {
      return;
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 1800);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) {
      throw new Error("execCommand copy failed");
    }
  }

  if (langSelect) {
    langSelect.addEventListener("change", () => {
      applyLanguage(langSelect.value);
    });
  }

  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      applyTheme(currentTheme === "inverted" ? "default" : "inverted", true);
    });
  });

  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.dataset.copy;
      try {
        await copyText(value);
        showToast(`${t("copy.done")} ${value}`);
        button.classList.add("is-copied");
        window.setTimeout(() => {
          button.classList.remove("is-copied");
        }, 1200);
      } catch (error) {
        showToast(t("copy.error"));
        void error;
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") {
        return;
      }
      const target = document.querySelector(hash);
      if (!target) {
        return;
      }
      event.preventDefault();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start"
      });
      history.replaceState(null, "", hash);
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus({ preventScroll: true });
    });
  });

  applyTheme(readStoredTheme(), false);
  applyLanguage(detectLanguage());
})();