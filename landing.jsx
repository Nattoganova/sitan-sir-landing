// Sitan Sir — Landing page · D3 Bold Milk
// Sections: Nav · Hero · Why it works · Made by teacher · Bot quality · vs ChatGPT · Pricing · FAQ · Footer CTA

const { useState } = React;

// ───────────────────── Mascot · V2 chosen direction (bowl + spoon, 3/4 view, curd heap inside)
function MascotCheese({ size = 200 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      {/* Spoon */}
      <rect x="62" y="14" width="6" height="42" rx="3" fill="#B47A1E" stroke="#14110D" strokeWidth="2.2" transform="rotate(20 65 35)" />
      <ellipse cx="74" cy="22" rx="9" ry="6" fill="#E5A436" stroke="#14110D" strokeWidth="2.5" transform="rotate(20 74 22)" />
      {/* Bowl body (3/4 perspective) */}
      <path d="M 14 50 A 36 14 0 0 0 86 50 L 80 78 A 30 10 0 0 1 20 78 Z" fill="#F2E7C8" stroke="#14110D" strokeWidth="3" strokeLinejoin="round" />
      {/* Top rim ellipse */}
      <ellipse cx="50" cy="50" rx="36" ry="14" fill="#FAF6EC" stroke="#14110D" strokeWidth="3" />
      {/* Curd heap inside */}
      <path d="M 22 50 Q 35 38 50 36 Q 65 38 78 50 Q 65 56 50 56 Q 35 56 22 50 Z" fill="#F8F1DE" stroke="#14110D" strokeWidth="2" strokeLinejoin="round" />
      {/* Curd granules */}
      <circle cx="36" cy="46" r="1.6" fill="#14110D" opacity="0.7" />
      <circle cx="46" cy="42" r="1.4" fill="#14110D" opacity="0.6" />
      <circle cx="56" cy="44" r="1.6" fill="#14110D" opacity="0.7" />
      <circle cx="64" cy="47" r="1.2" fill="#14110D" opacity="0.55" />
      <circle cx="42" cy="49" r="1.3" fill="#14110D" opacity="0.55" />
      <circle cx="52" cy="50" r="1.4" fill="#14110D" opacity="0.6" />
    </svg>
  );
}

function MascotCheese__unused({ size = 200 }) {
  // crumbs: irregular pile on a wooden board, 3/4 view
  const crumbs = [
    // back row (smaller, behind)
    { x: 70, y: 96, rx: 7, ry: 5 },
    { x: 86, y: 90, rx: 9, ry: 6 },
    { x: 102, y: 86, rx: 11, ry: 7 },
    { x: 120, y: 90, rx: 9, ry: 6 },
    { x: 134, y: 96, rx: 7, ry: 5 },
    // mid row
    { x: 78, y: 108, rx: 10, ry: 6.5 },
    { x: 100, y: 104, rx: 14, ry: 8 },
    { x: 124, y: 108, rx: 10, ry: 6.5 },
    // front (largest)
    { x: 92, y: 118, rx: 11, ry: 7 },
    { x: 114, y: 118, rx: 11, ry: 7 },
    // scattered crumbs on board
    { x: 56, y: 132, rx: 3.5, ry: 2.5 },
    { x: 148, y: 128, rx: 3, ry: 2 },
    { x: 60, y: 122, rx: 2.5, ry: 1.8 },
    { x: 142, y: 138, rx: 4, ry: 2.6 },
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none">
      {/* wooden board · shadow */}
      <ellipse cx="100" cy="148" rx="86" ry="22" fill="#14110D" opacity="0.08" />
      {/* wooden board · side thickness */}
      <path d="M 18 138 A 82 18 0 0 0 182 138 L 182 146 A 82 18 0 0 1 18 146 Z" fill="#8A5A2E" stroke="#14110D" strokeWidth="3" strokeLinejoin="round" />
      {/* wooden board · top */}
      <ellipse cx="100" cy="138" rx="82" ry="18" fill="#C18A4E" stroke="#14110D" strokeWidth="3" />
      {/* wood grain */}
      <path d="M 40 134 Q 100 130 160 134" stroke="#8A5A2E" strokeWidth="1.4" fill="none" opacity="0.5" />
      <path d="M 50 142 Q 100 145 150 142" stroke="#8A5A2E" strokeWidth="1.2" fill="none" opacity="0.4" />
      {/* cheese pile · soft shadow under */}
      <ellipse cx="100" cy="130" rx="46" ry="8" fill="#14110D" opacity="0.10" />
      {/* parsley sprig · accent */}
      <g transform="translate(146 108) rotate(20)">
        <ellipse cx="0" cy="0" rx="5" ry="3" fill="#5C7A5F" stroke="#14110D" strokeWidth="1.4" />
        <ellipse cx="-6" cy="-4" rx="4" ry="2.5" fill="#5C7A5F" stroke="#14110D" strokeWidth="1.4" />
        <ellipse cx="-10" cy="2" rx="4" ry="2.5" fill="#5C7A5F" stroke="#14110D" strokeWidth="1.4" />
      </g>
      {/* cheese crumbs */}
      {crumbs.map((c, i) => (
        <ellipse key={i} cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} fill="#FFFBF2" stroke="#14110D" strokeWidth="2.2" />
      ))}
      {/* texture dots on cheese */}
      <circle cx="96" cy="104" r="0.9" fill="#14110D" opacity="0.25" />
      <circle cx="108" cy="108" r="0.9" fill="#14110D" opacity="0.25" />
      <circle cx="100" cy="100" r="0.8" fill="#14110D" opacity="0.2" />
      <circle cx="116" cy="104" r="0.8" fill="#14110D" opacity="0.2" />
      <circle cx="86" cy="108" r="0.7" fill="#14110D" opacity="0.2" />
      {/* little face on top crumb */}
      <circle cx="98" cy="84" r="1.4" fill="#14110D" />
      <circle cx="106" cy="84" r="1.4" fill="#14110D" />
      <path d="M 99 89 Q 102 91 105 89" stroke="#14110D" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* tiny rosy cheek */}
      <ellipse cx="94" cy="87" rx="1.6" ry="1" fill="#E5A436" opacity="0.5" />
      <ellipse cx="110" cy="87" rx="1.6" ry="1" fill="#E5A436" opacity="0.5" />
      {/* steam · subtle */}
      <path d="M 80 70 Q 76 62 80 54 Q 84 46 80 38" stroke="#14110D" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.35" />
      <path d="M 120 70 Q 116 62 120 54 Q 124 46 120 38" stroke="#14110D" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.35" />
    </svg>
  );
}

// ───────────────────── Nav
// tiny logo · same bowl+spoon at small scale
function LogoCheese() {
  return (
    <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
      <rect x="62" y="14" width="6" height="42" rx="3" fill="#B47A1E" stroke="#14110D" strokeWidth="3" transform="rotate(20 65 35)" />
      <ellipse cx="74" cy="22" rx="9" ry="6" fill="#FFFBF2" stroke="#14110D" strokeWidth="3" transform="rotate(20 74 22)" />
      <path d="M 14 50 A 36 14 0 0 0 86 50 L 80 78 A 30 10 0 0 1 20 78 Z" fill="#F2E7C8" stroke="#14110D" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="50" cy="50" rx="36" ry="14" fill="#FAF6EC" stroke="#14110D" strokeWidth="4" />
      <path d="M 22 50 Q 35 38 50 36 Q 65 38 78 50 Q 65 56 50 56 Q 35 56 22 50 Z" fill="#F8F1DE" stroke="#14110D" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

function Nav() {
  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <a href="#" className="logo">
          <span className="logo-mark"><LogoCheese /></span>
          <span>Sitan Sir</span>
        </a>
        <div className="nav-links">
          <a href="#why">Как это работает</a>
          <a href="#teacher">Команда</a>
          <a href="#vs">vs ChatGPT</a>
          <a href="#pricing">Цены</a>
          <a href="#faq">FAQ</a>
        </div>
        <a href="#" className="nav-cta">
          Войти
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </div>
    </nav>
  );
}

// ───────────────────── Hero
function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">сербский по ситуациям · telegram & web · учитесь где удобно</div>
          <h1>Сербский<br />для реальной жизни.</h1>
          <p className="hero-tagline">Готовим к <span className="hero-tagline-em">конкретным ситуациям</span> — пекарня, рынок, врач, банк. Не «к языку вообще», а к тому, что вам нужно сказать сегодня.</p>
          <p className="lead">
            Сначала живой пример. Потом разбор слов и форм. Потом тренировка с ботом, который мягко поправляет. Через десять минут вы готовы к разговору.
          </p>
          <div className="hero-ctas">
            <a href="#" className="btn btn-primary">
              Открыть приложение
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8l3 3 9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a href="#why" className="btn btn-ghost">Как это работает →</a>
          </div>
          <div className="hero-meta">
            <span><span className="dot"></span>Три темы бесплатно</span>
            <span><span className="dot"></span>Без приложений и регистраций</span>
            <span><span className="dot"></span>Материалы от живого преподавателя</span>
          </div>
        </div>
        <div className="hero-mascot-card">
          <span className="tape">sitan sir · почти что творог</span>
          <div style={{ display: "grid", placeItems: "center", padding: "8px 0 4px" }}>
            <MascotCheese size={230} />
          </div>
          <div style={{ marginTop: 16, paddingTop: 18, borderTop: "1px dashed rgba(20,17,13,0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--ink-soft)" }}>
              <span>40+ тем</span>
              <span>1 200+ диалогов</span>
              <span>10 мин/день</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ───────────────────── WHY IT WORKS · 3-step methodology
function Why() {
  const steps = [
    {
      num: "1",
      title: "Показываем",
      desc: "Сначала вы видите живой пример: текст или диалог из настоящей ситуации. Со всеми «ma daj», «evo», «more» — как говорят на самом деле.",
      demo: (
        <>
          — Dajte mi, molim vas, <b>jednu pogaču</b>.<br />
          — Celu ili pola? <b>Topla je</b>, tek je izašla.
        </>
      ),
    },
    {
      num: "2",
      title: "Учим",
      desc: "Разбираем слова и фразы из ситуации. Карточки с интервальным повторением, упражнения на лексику, мини-задания на конструкции — несколько форматов, чтобы слова закрепились.",
      demo: (
        <>
          <b>pogača</b> <span style={{ color: "var(--ink-mute)" }}>·сущ. ж.р.</span><br />
          круглый плоский хлеб
        </>
      ),
    },
    {
      num: "3",
      title: "Репетируем",
      desc: "Дальше — тренировка с ботом в двух режимах. Сначала бот задаёт заготовленные вопросы по теме и даёт фидбек — можно переотвечать, пока не сложится. Потом — свободная сценка: вы и бот разыгрываете ситуацию по ролям.",
      demo: (
        <>
          <div style={{ display: "flex", gap: 6, marginBottom: 8, fontSize: 11, fontFamily: "Geist Mono", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-soft)" }}>
            <span style={{ background: "var(--cream-deep)", padding: "2px 6px" }}>1 · вопросы</span>
            <span style={{ background: "var(--cream-deep)", padding: "2px 6px" }}>2 · сценка</span>
          </div>
          <b>Бот:</b> Izvolite?<br />
          <b>Вы:</b> Jednu <span style={{ color: "var(--warm)" }}>pogaču</span>, molim.
        </>
      ),
    },
  ];
  return (
    <section id="why" className="why-bg">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Почему это работает</div>
          <h2>Три шага. В таком порядке.</h2>
          <p>
            Это не наше изобретение — так устроен подход <i>task-based learning</i>, по которому работают
            нормальные языковые школы. Мы просто перенесли в приложение — учитесь там, где удобно.
          </p>
        </div>
        <div className="why-grid">
          {steps.map((s) => (
            <div key={s.num} className="why-step">
              <div className="num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="demo">{s.demo}</div>
            </div>
          ))}
        </div>
        <div className="why-method">
          <div className="text">
            <div className="label">Методика · task-based learning</div>
            <h4>Готовим к конкретной ситуации, а не «к языку вообще»</h4>
            <p>
              В классических курсах вы три месяца учите алфавит и склонения, а потом всё равно не можете
              купить хлеб. У нас наоборот: каждая тема — это короткая, законченная сцена из жизни.
              Через 10 минут вы её можете отыграть.
            </p>
          </div>
        </div>
        <div className="why-aside">
          <div className="aside-text">
            <div className="eyebrow">для ботанов</div>
            <h4>А где грамматика?</h4>
            <p>
              Ставка — на лексику, готовые фразы и конструкции, которые сразу можно использовать.
              Падежи и формы всплывают там, где без них непонятно — не раньше.
            </p>
            <p>
              Но если любите разложить всё по полочкам — есть <b>отдельный раздел грамматики</b> и
              <b> справочник глаголов</b> со всеми формами. Открыть можно в любой момент, проходить подряд необязательно.
            </p>
          </div>
          <div className="aside-card">
            <div className="card-tab">справочник · глагол</div>
            <div className="card-body">
              <div className="verb-head">
                <div className="verb">ići</div>
                <div className="gloss">идти, ходить · несов. вид</div>
              </div>
              <div className="conj-label">презент</div>
              <table className="conj">
                <tbody>
                  <tr><td>ja</td><td><b>idem</b></td><td>mi</td><td><b>idemo</b></td></tr>
                  <tr><td>ti</td><td><b>ideš</b></td><td>vi</td><td><b>idete</b></td></tr>
                  <tr><td>on / ona</td><td><b>ide</b></td><td>oni</td><td><b>idu</b></td></tr>
                </tbody>
              </table>
              <div className="conj-foot">+ перфект · футур · аорист · императив</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ───────────────────── TEACHER · two-person team, swipeable
function Teacher() {
  const profiles = [
    {
      key: "nadya",
      initial: "Н",
      name: "Надя",
      role: "автор курса · преподаватель",
      tagline: "Кандидат филологических наук, выпускница СПбГУ. Сербский — научная специальность, а не побочная подработка.",
      bullets: [
        ["Кандидат филологических наук", "Окончила СПбГУ, защитила диссертацию по лингвистике. Сербский — её основная академическая специализация."],
        ["Написала каждый урок сама", "40+ тем — тексты, диалоги, объяснения, словари. Ни одной строчки не сгенерировала нейросеть."],
        ["Знает, как говорят в Белграде", "«More, daj mi...» вместо учебникового «Molim vas, mogu li da...» — потому что в пекарне говорят именно так."],
        ["Отвечает за курс целиком", "От плана и методики до проверки каждого диалога. Если в материале что-то не так — это к ней."],
      ],
      photoLabel: "фото · Надя",
    },
    {
      key: "natasha",
      initial: "Н",
      name: "Наташа",
      role: "придумала и сделала приложение",
      tagline: "Не самая прилежная ученица Нади. Не делала домашку. Решила, что раз учить так трудно — пусть будет приложение.",
      bullets: [
        ["Жила в Белграде", "На своей шкуре прошла все эти пекаре, апотеке и шалтере у банке. Темы курса — из её ситуаций."],
        ["Делает продукт", "Разработка, дизайн, бот, всё, что не язык. Надя пишет — Наташа собирает."],
        ["Перепробовала всё", "Даже когда есть база, хочется подготовится к разговору  — а такого на рынке нет. Поэтому собрала своё."],
        ["Тестирует на себе", "Каждая тема сначала проходится ею. Если получается у тех, кто не делал домашку — получится у всех."],
      ],
      photoLabel: "фото · Наташа, основательница",
    },
  ];
  const [idx, setIdx] = React.useState(0);
  const p = profiles[idx];
  const prev = () => setIdx((i) => (i - 1 + profiles.length) % profiles.length);
  const next = () => setIdx((i) => (i + 1) % profiles.length);
  return (
    <section id="teacher">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Команда · два человека</div>
          <h2>Sitan Sir делают двое.</h2>
          <p>
            Надя отвечает за уроки и весь материал — пишет темы, диалоги, объяснения. Наташа собирает из этого приложение. Маленькая команда, но каждая отвечает за своё ремесло целиком.
          </p>
        </div>

        <div className="teacher-deck">
          <div className="deck-tabs">
            {profiles.map((pf, i) => (
              <button
                key={pf.key}
                className={"deck-tab" + (i === idx ? " active" : "")}
                onClick={() => setIdx(i)}
              >
                <span className="ava">{pf.initial}</span>
                <span className="lbl">
                  <b>{pf.name}</b>
                  <small>{pf.role}</small>
                </span>
              </button>
            ))}
            <div className="deck-counter">
              <span>{String(idx + 1).padStart(2, "0")}</span> / {String(profiles.length).padStart(2, "0")}
            </div>
          </div>

          <div className="deck-card" key={p.key}>
            <div className="teacher-photo">
              <div className="placeholder">{p.photoLabel}</div>
              <div className="stamp">
                <div className="a">{p.initial}</div>
                <div className="meta">
                  <b>{p.name}</b>
                  <div>{p.role}</div>
                </div>
              </div>
            </div>
            <div className="deck-body">
              <div className="teacher-quote">{p.tagline}</div>
              <ul className="teacher-bullets">
                {p.bullets.map(([title, body]) => (
                  <li key={title}>
                    <span className="tick">✓</span>
                    <span><b>{title}.</b> {body}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="deck-nav">
            <button onClick={prev} aria-label="предыдущий">←</button>
            <button onClick={next} aria-label="следующий">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ───────────────────── BOT QUALITY
function Bot() {
  const cards = [
    { title: "Знает падежи", body: "Бот видит ошибки в склонениях и формах глагола — потому что мы научили его на сербской грамматике, а не на «smatter of Yugoslav languages»." },
    { title: "Не путает с хорватским и боснийским", body: "Универсальные чат-боты сваливают всё в кучу «BCS». Наш — только сербский, только латиница/кириллица по вашему выбору." },
    { title: "Помнит контекст разговора", body: "Внутри одного диалога бот держит в голове, что вы только что прошли — и подстраивает следующий вопрос под уровень, который вы только что показали. Не сбрасывает всё на старт каждые две реплики." },
    { title: "Поправляет мягко", body: "Не подчёркивает красным каждую запятую. Сначала отвечает по смыслу, потом аккуратно показывает, как было бы правильнее." },
  ];
  return (
    <section className="bot-bg">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Бот, который не лажает</div>
          <h2>Не просто GPT с промптом «отвечай по-сербски».</h2>
          <p>
            Мы настроили модель специально под сербский язык и под методику курса. Поэтому она ведёт себя как репетитор, а не как поисковик с акцентом.
          </p>
        </div>
        <div className="bot-grid">
          <div className="bot-cards">
            {cards.map((c) => (
              <div key={c.title} className="bot-card">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
          <div className="bot-chat">
            <div className="head">
              <div className="avatar"></div>
              <div>
                <b>Sitan Sir · бот</b>
                <small>тема · «u pekari»</small>
              </div>
            </div>
            <div className="bub bot">Izvolite, šta želite?</div>
            <div className="bub user">Hoću <i>jednu pogača</i>, molim</div>
            <div className="bub bot">
              Готово! Маленькая поправка — <span className="correct">jednu pogaču</span> (винительный падеж: погача → погачу).<br />
              <small>А вообще — отлично, продолжайте.</small>
            </div>
            <div className="bub user">Jednu pogaču, molim</div>
            <div className="bub bot">Topla ili hladna?</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ───────────────────── VS CHATGPT
function VsChatGPT() {
  const rows = [
    { label: "40+ конкретных ситуаций (pekara, pijaca, apoteka, kafana)", gpt: false, ss: true },
    { label: "Чистый сербский — без каши с хорватским и боснийским", gpt: false, ss: true },
    { label: "Видит и поправляет ошибки в падежах и формах", gpt: false, ss: true },
    { label: "Помнит контекст диалога и подстраивает уровень", gpt: false, ss: true },
    { label: "Интервальное повторение — возвращает забытые слова", gpt: false, ss: true },
    { label: "Материалы написаны преподавателем, а не генерацией", gpt: false, ss: true },
    { label: "Отдельный раздел грамматики и справочник глаголов", gpt: false, ss: true },
    { label: "Готовые тренировки на конкретные сценарии", gpt: false, ss: true },
    { label: "Доступен 24/7, отвечает за секунду", gpt: true, ss: true },
    { label: "Бесплатно", gpt: true, ss: false },
  ];
  return (
    <section id="vs">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Честный разговор</div>
          <h2>А зачем платить, если есть бесплатный ChatGPT?</h2>
          <p>
            Справедливый вопрос. Им можно учить сербский — мы пробовали. Вот где он ломается.
          </p>
        </div>
        <div className="vs-table">
          <div className="vs-row head">
            <div className="vs-cell"> </div>
            <div className="vs-cell">ChatGPT</div>
            <div className="vs-cell ss">Sitan Sir</div>
          </div>
          {rows.map((r) => (
            <div key={r.label} className="vs-row">
              <div className="vs-cell"><span className="label">{r.label}</span></div>
              <div className="vs-cell mark">
                <span className={r.gpt ? "yes" : "no"}>{r.gpt ? "✓" : "—"}</span>
              </div>
              <div className="vs-cell mark ss">
                <span className={r.ss ? "yes" : "no"}>{r.ss ? "✓" : "—"}</span>
              </div>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 28, fontSize: 14, color: "var(--ink-soft)", maxWidth: 720 }}>
          Мы не против ChatGPT — он отличный для тысячи других задач. Просто язык учат не им, а через
          структуру, повторение и контекст. Это другое ремесло.
        </p>
      </div>
    </section>
  );
}

// ───────────────────── PRICING
function Pricing() {
  return (
    <section id="pricing" className="price-bg">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Цена</div>
          <h2>Дешевле одной кафы в неделю.</h2>
          <p>Три темы — бесплатно. Без карты. Без триала с автосписанием. Понравится — продолжите.</p>
        </div>
        <div className="price-grid">
          <div className="price-card">
            <div className="tier">Знакомство</div>
            <div className="amount">€0</div>
            <div className="per">три темы целиком</div>
            <ul>
              <li>Три полные темы — пример, словарь, грамматика, бот</li>
              <li>Без регистрации</li>
              <li>Чтобы понять, подходит ли вам подход</li>
            </ul>
            <a href="#" className="pick">Попробовать бесплатно</a>
          </div>
          <div className="price-card featured">
            <div className="tier">Текстовый <span className="badge">популярный</span></div>
            <div className="amount"><sup>€</sup>9,90</div>
            <div className="per">в месяц · отмена в любой момент</div>
            <ul>
              <li>Все 40+ тем и категорий</li>
              <li>Бот с разбором ошибок без ограничений</li>
              <li>Интервальное повторение и прогресс</li>
              <li>Новые темы каждый месяц</li>
            </ul>
            <a href="#" className="pick">Оформить</a>
          </div>
          <div className="price-card">
            <div className="tier">Голосовой</div>
            <div className="amount"><sup>€</sup>17,90</div>
            <div className="per">в месяц · с озвучкой и голосовым ботом</div>
            <ul>
              <li>Всё из текстового тарифа</li>
              <li>Бот отвечает голосом — слышите живую речь</li>
              <li>Можно отвечать голосом — без печати</li>
            </ul>
            <a href="#" className="pick">Оформить</a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ───────────────────── FAQ
function FAQ() {
  const qs = [
    {
      q: "У меня вообще нулевой сербский. Подойдёт?",
      a: "Да. Первые темы — самые базовые ситуации (поздороваться, купить хлеб, заказать кофе). Они устроены так, что вы выучите конкретные слова и фразы под конкретную сцену. Это лучше, чем три недели зубрить алфавит без контекста.",
    },
    {
      q: "Я уже знаю сербский на B1. Будет полезно?",
      a: "Да, но иначе. На B1 вам не нужны базовые темы — зато нужны точные обороты для конкретных ситуаций: разговор с врачом, оформление документов в МУП, разговор с домовладельцем. Эти темы у нас есть, и они написаны под реальные сербские реалии.",
    },
    {
      q: "Это ещё одно приложение, которое надо устанавливать?",
      a: "Нет. Sitan Sir работает прямо внутри Telegram (как Mini App) или просто в браузере на телефоне и компьютере. Никаких сторов, ничего ставить не надо. Где удобнее — там и учитесь, прогресс везде один.",
    },
    {
      q: "Чем диалоги с ботом отличаются от ChatGPT?",
      a: "Бот заранее знает контекст темы, которую вы проходите. Он знает, какие слова вы выучили вчера, и старается их вставить. Он умеет видеть ошибки в падежах и формах глагола — потому что сербский для него не «одна из ста сорока задач», а единственная.",
    },
    {
      q: "Что значит «материалы от живого преподавателя»?",
      a: "Каждую тему — диалог, словарь, объяснение грамматики, упражнения — составляла Ана, сербская преподавательница с восьмилетним опытом в Белграде. Не сгенерировано нейросетью. Под каждой темой есть имя автора.",
    },
    {
      q: "Я могу отменить подписку?",
      a: "Да, в любой момент. Доступ останется до конца оплаченного периода. Без писем «вы уверены», без удержаний.",
    },
    {
      q: "Что насчёт латиницы и кириллицы?",
      a: "На выбор. В настройках можно переключиться — все материалы доступны в обоих вариантах.",
    },
  ];
  return (
    <section id="faq">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">FAQ</div>
          <h2>Понятные вопросы.</h2>
        </div>
        <div className="faq-grid">
          {qs.map((q, i) => (
            <details className="faq" key={i} {...(i === 0 ? { open: true } : {})}>
              <summary>{q.q}</summary>
              <p>{q.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ───────────────────── FOOTER
function FooterCTA() {
  return (
    <section className="footer-cta">
      <div className="wrap">
        <h2>Начните с <span className="hl">одной ситуации</span>.</h2>
        <p>
          Три темы бесплатно. Десять минут — и в следующей пекарне, на следующем рынке, у следующего врача вы будете готовы.
        </p>
        <a href="#" className="btn btn-primary">
          Открыть приложение
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
        <div className="wrap footer-meta" style={{ padding: 0 }}>
          <span>© Sitan Sir · 2026 · сделано в Белграде</span>
          <span style={{ display: "flex", gap: 18 }}>
            <a href="#">Telegram</a>
            <a href="#">Контакты</a>
            <a href="#">Privacy</a>
          </span>
        </div>
      </div>
    </section>
  );
}

// ───────────────────── App
function App() {
  return (
    <div data-screen-label="Landing">
      <Nav />
      <Hero />
      <Why />
      <Teacher />
      <Bot />
      <VsChatGPT />
      <Pricing />
      <FAQ />
      <FooterCTA />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
