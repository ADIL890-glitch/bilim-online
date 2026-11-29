'use strict';

const translations = {
  kk: {
    brandTagline: 'Білімге бастар жол', navHome: 'Басты бет', navCourses: 'Курстар', navTests: 'Тесттер', navContact: 'Байланыс', chooseLanguage: 'Тілді таңдаңыз',
    heroEyebrow: 'КОЛЛЕДЖ СТУДЕНТТЕРІНЕ АРНАЛҒАН БІЛІМ БЕРУ ОРТАСЫ', heroTitle: 'Біліміңді дамыт.<br><span>Кәсіби жолыңды баста.</span>', heroDescription: 'Теорияны практикамен ұштастыр: бейнесабақтарды көр, күрделі тапсырмаларды орында және болашақ мамандығыңа қажет дағдыларды дамыт.', exploreCourses: 'Курстарды көру', tryQuiz: 'Біліміңді тексер', heroCommunity: 'Колледж студенттеріне арналған', heroCommunitySub: 'теория, тәжірибе және цифрлық дағдылар бір жерде', artDailyGoal: 'Күндік мақсат', artCompleted: 'Орындалды!', artMyProgress: 'МЕНІҢ ҮЛГЕРІМІМ', artWeeklyProgress: 'Осы аптадағы оқу нәтижесі', dayMon: 'Дс', dayTue: 'Сс', dayWed: 'Ср', dayThu: 'Бс', dayFri: 'Жм', daySat: 'Сб', daySun: 'Жс', artMathCourse: 'Математика', artLessonDone: '12 сабақтың 8-і', artGreatWork: 'Жарайсың!', artStreak: '3 күн қатарынан оқыдың',
    statLanguages: 'тілде оқу', statAccess: 'кез келген уақытта', statFlexible: 'оқу курсы', statCuriosity: 'үздіксіз даму', whyUs: 'КОЛЛЕДЖДЕ ОҚУҒА АРНАЛҒАН', featuresTitle: 'Кәсіби дамуыңа <span>қажет мүмкіндіктер</span>', featuresDescription: 'Оқу материалдарын меңгеріп, тәжірибелік тапсырмалар арқылы біліміңді бекіт.', featureOneTitle: 'Жүйелі оқу курстары', featureOneText: 'Математика, физика, бағдарламалау және басқа бағыттар бойынша тақырыптарды ретімен меңгер.', learnMore: 'Толығырақ', featureTwoTitle: 'Практикалық тапсырмалар', featureTwoText: 'Әр сабақтағы тапсырмаларды орындап, жауабыңды тексер және оқу барысындағы нәтижені бақыла.', startTesting: 'Тестті бастау', featureThreeTitle: 'Икемді цифрлық орта', featureThreeText: 'Үш тілдің бірін таңдап, телефоннан немесе компьютерден өз уақытыңа сай оқы.', choosePath: 'Бағытты таңдау', readyToStart: 'БОЛАШАҚ МАМАНДЫҒЫҢА ҚАДАМ ЖАСА', ctaTitle: 'Жаңа білім — кәсіби мүмкіндіктердің бастауы.', ctaText: 'Өзіңе қажет бағытты таңдап, Bilim Online платформасында дамуды баста.', findCourse: 'Курстарды қарау', footerText: 'Білім — кәсіби болашақтың негізі.',
    coursesEyebrow: 'БІЛІМІҢДІ ДАМЫТ', coursesTitle: 'Өзіңе лайық <span>курсты таңда</span>', coursesLead: 'Мектеп пәндерін түсінікті сабақтар мен практикалық тапсырмалар арқылы меңгер.', allCourses: 'Барлық курстар', courseCount: 'Өзіңе қызықты бағытты таңда', filterAll: 'Барлығы', filterStem: 'Жаратылыстану', filterHumanities: 'Гуманитарлық', filterSkills: 'Дағдылар', categoryMath: 'Математика', categoryPhysics: 'Физика', categoryProgramming: 'Бағдарламалау', categoryKazakh: 'Қазақ тілі', categoryHistory: 'Қазақстан тарихы', categorySkills: 'Оқу дағдылары', levelBeginner: 'Бастапқы', levelIntermediate: 'Орташа', levelAll: 'Барлық деңгейге арналған', duration4: '4 сабақ', duration5: '5 сабақ', duration6: '6 сабақ', duration7: '7 сабақ', duration8: '8 сабақ', courseMathTitle: 'Математикалық сауаттылық', courseMathText: 'Есептерді шешу, формулаларды түсіну және логикалық ойлау.', coursePhysicsTitle: 'Физика күнделікті өмірде', coursePhysicsText: 'Қозғалыс, күш, энергия және табиғат заңдары туралы.', courseCodeTitle: 'Кодтауды баста', courseCodeText: 'Алгоритмдер мен JavaScript негіздерін шағын жобалар арқылы үйрен.', courseKazakhTitle: 'Қазақ тілін жетілдіру', courseKazakhText: 'Грамматика, сөздік қор және сауатты жазу дағдылары.', courseHistoryTitle: 'Қазақстан тарихына саяхат', courseHistoryText: 'Маңызды кезеңдер, тарихи тұлғалар мен оқиғалар.', courseSkillsTitle: 'Тиімді оқу әдістері', courseSkillsText: 'Уақытты жоспарлау, есте сақтау және мақсат қою.', courseIncludes: 'Видео · тапсырма', chooseCourse: 'Курсты ашу', noCourses: 'Бұл санатта әзірге курс жоқ.',
    testsEyebrow: 'БІЛІМІҢДІ ТЕКСЕР', testsTitle: 'Кішкентай тест, <span>үлкен нәтиже</span>', testsLead: '5 сұраққа жауап беріп, біліміңді тексер. Әр жауаптан кейін түсіндірме аласың.', miniChallenge: 'ШАҒЫН БІЛІМ СЫНАҒЫ', quizAsideTitle: 'Өзіңе сеніп, байқап көр!', quizAsideText: 'Асықпай ойлан. Қате жауап та — жаңа нәрсе үйренудің бір жолы.', fiveQuestions: '5 сұрақ', instantFeedback: 'Жедел түсіндірме', noPressure: 'Баға қойылмайды', generalKnowledge: 'ЖАЛПЫ БІЛІМ', selectAnswer: 'Бір дұрыс жауапты таңда', checkAnswer: 'Жауапты тексеру', nextQuestion: 'Келесі сұрақ', finishQuiz: 'Нәтижені көру', quizComplete: 'ТЕСТ АЯҚТАЛДЫ', tryAgain: 'Қайта өту', yourScore: 'Сенің нәтижең', resultExcellent: 'Тамаша жұмыс!', resultGood: 'Жақсы нәтиже!', resultPractice: 'Жалғастыра бер!', resultExcellentText: 'Өте жақсы! Сен сұрақтардың көбіне дұрыс жауап бердің.', resultGoodText: 'Жақсы жұмыс! Тағы аздап жаттықсаң, нәтижені жақсарта аласың.', resultPracticeText: 'Бұл тек бастамасы. Қателерді қарап шығып, тағы бір рет байқап көр.', correctLabel: 'Дұрыс жауап!', incorrectLabel: 'Әлі де үйренуге мүмкіндік бар.', feedbackChoose: 'Алдымен жауап нұсқасын таңда.',
    contactEyebrow: 'БІЗ ӘРҚАШАН БАЙЛАНЫСТАМЫЗ', contactTitle: 'Сұрағың бар ма? <span>Жазып жібер.</span>', contactLead: 'Ұсынысыңды, сұрағыңды немесе пікіріңді қалдыр. Біз үшін әр оқушының пікірі маңызды.', getInTouch: 'БАЙЛАНЫС АҚПАРАТЫ', contactPanelTitle: 'Сөйлесіп көрейік.', contactPanelText: 'Оқу платформасына қатысты сұрақтар мен ұсыныстарды қуана тыңдаймыз.', emailLabel: 'Электрондық пошта', workingHours: 'Жұмыс уақыты', workingHoursValue: 'Дс–Жм, 09:00–18:00', contactNote: 'Бұл — оқу жобасының демонстрациялық нұсқасы. Хат нақты серверге жіберілмейді.', sendMessage: 'Хабарлама жіберу', formIntro: 'Төмендегі форманы толтыр — бізге не айтқың келетінін бөліс.', formName: 'Аты-жөнің', formEmail: 'Электрондық пошта', formTopic: 'Хабарлама тақырыбы', selectTopic: 'Тақырыпты таңда', topicCourse: 'Курстар туралы', topicTechnical: 'Техникалық мәселе', topicSuggestion: 'Ұсыныс', topicOther: 'Басқа сұрақ', formMessage: 'Хабарлама', sendButton: 'Хабарламаны жіберу', formPrivacy: 'Ақпаратың тек осы демо-форманың тексерілуі үшін қолданылады.', namePlaceholder: 'Аты-жөніңді енгіз', emailPlaceholder: 'sen@example.com', messagePlaceholder: 'Хабарламаңды осында жаз...', formSuccess: 'Рақмет! Форма сәтті тексерілді. Бұл демо нұсқа хабарламаны серверге жібермейді.', courseSelectedPrefix: 'Таңдалған курс: ', courseSelectedSuffix: '. Байланыс беті арқылы қызығушылығыңды білдіре аласың.', artLabTitle: 'IT зертханасы', artLabSubtitle: 'Цифрлық дағдылар', artProjectTitle: 'Жобалық жұмыс', artProjectSubtitle: 'Тәжірибе арқылы үйрену', artPracticeTitle: 'Практика', artPracticeSubtitle: 'Білімді қолдану', campusCaption: 'БІЛІМ · ТЕХНОЛОГИЯ · КӘСІП'
  },
  ru: {
    brandTagline: 'Путь к знаниям', navHome: 'Главная', navCourses: 'Курсы', navTests: 'Тесты', navContact: 'Контакты', chooseLanguage: 'Выберите язык',
    heroEyebrow: 'ОБРАЗОВАТЕЛЬНАЯ СРЕДА ДЛЯ СТУДЕНТОВ КОЛЛЕДЖЕЙ', heroTitle: 'Развивай знания.<br><span>Строй профессиональное будущее.</span>', heroDescription: 'Соединяй теорию с практикой: смотри видеоуроки, выполняй сложные задания и развивай навыки, необходимые будущему специалисту.', exploreCourses: 'Смотреть курсы', tryQuiz: 'Проверить знания', heroCommunity: 'Для студентов колледжей', heroCommunitySub: 'теория, практика и цифровые навыки на одной платформе', artDailyGoal: 'Цель на день', artCompleted: 'Выполнено!', artMyProgress: 'МОЙ ПРОГРЕСС', artWeeklyProgress: 'Результаты обучения за неделю', dayMon: 'Пн', dayTue: 'Вт', dayWed: 'Ср', dayThu: 'Чт', dayFri: 'Пт', daySat: 'Сб', daySun: 'Вс', artMathCourse: 'Математика', artLessonDone: '8 из 12 уроков', artGreatWork: 'Отлично!', artStreak: 'Ты учился 3 дня подряд',
    statLanguages: 'языка обучения', statAccess: 'доступ в любое время', statFlexible: 'учебных курсов', statCuriosity: 'непрерывное развитие', whyUs: 'ДЛЯ ОБУЧЕНИЯ В КОЛЛЕДЖЕ', featuresTitle: 'Всё необходимое для <span>профессионального роста</span>', featuresDescription: 'Изучай учебные материалы и закрепляй знания с помощью практических заданий.', featureOneTitle: 'Структурированные курсы', featureOneText: 'Последовательно изучай темы по математике, физике, программированию и другим направлениям.', learnMore: 'Подробнее', featureTwoTitle: 'Практические задания', featureTwoText: 'Выполняй задания к урокам, проверяй ответы и отслеживай свой учебный прогресс.', startTesting: 'Начать тест', featureThreeTitle: 'Гибкая цифровая среда', featureThreeText: 'Выбирай один из трёх языков и занимайся в удобное время с телефона или компьютера.', choosePath: 'Выбрать направление', readyToStart: 'СДЕЛАЙ ШАГ К БУДУЩЕЙ ПРОФЕССИИ', ctaTitle: 'Новые знания открывают профессиональные возможности.', ctaText: 'Выбери подходящее направление и начни развиваться на платформе Bilim Online.', findCourse: 'Смотреть курсы', footerText: 'Знания — основа профессионального будущего.',
    coursesEyebrow: 'РАЗВИВАЙ СВОИ ЗНАНИЯ', coursesTitle: 'Выбери <span>подходящий курс</span>', coursesLead: 'Изучай школьные предметы с помощью понятных уроков и практических заданий.', allCourses: 'Все курсы', courseCount: 'Выбери направление по интересам', filterAll: 'Все', filterStem: 'Естественные науки', filterHumanities: 'Гуманитарные', filterSkills: 'Навыки', categoryMath: 'Математика', categoryPhysics: 'Физика', categoryProgramming: 'Программирование', categoryKazakh: 'Казахский язык', categoryHistory: 'История Казахстана', categorySkills: 'Навыки обучения', levelBeginner: 'Начальный', levelIntermediate: 'Средний', levelAll: 'Любой уровень', duration4: '4 урока', duration5: '5 уроков', duration6: '6 уроков', duration7: '7 уроков', duration8: '8 уроков', courseMathTitle: 'Математическая грамотность', courseMathText: 'Решение задач, понимание формул и логическое мышление.', coursePhysicsTitle: 'Физика в повседневной жизни', coursePhysicsText: 'Движение, сила, энергия и законы природы.', courseCodeTitle: 'Начни программировать', courseCodeText: 'Изучай алгоритмы и основы JavaScript на небольших проектах.', courseKazakhTitle: 'Совершенствуй казахский язык', courseKazakhText: 'Грамматика, словарный запас и навыки грамотного письма.', courseHistoryTitle: 'Путешествие по истории Казахстана', courseHistoryText: 'Важные эпохи, исторические личности и события.', courseSkillsTitle: 'Эффективные методы обучения', courseSkillsText: 'Планирование времени, запоминание и постановка целей.', courseIncludes: 'Видео · задания', chooseCourse: 'Открыть курс', noCourses: 'В этой категории пока нет курсов.',
    testsEyebrow: 'ПРОВЕРЬ СВОИ ЗНАНИЯ', testsTitle: 'Небольшой тест, <span>большой результат</span>', testsLead: 'Ответь на 5 вопросов и проверь свои знания. После каждого ответа ты получишь объяснение.', miniChallenge: 'НЕБОЛЬШАЯ ПРОВЕРКА ЗНАНИЙ', quizAsideTitle: 'Попробуй — у тебя получится!', quizAsideText: 'Не торопись с ответом. Даже ошибка — это возможность узнать что-то новое.', fiveQuestions: '5 вопросов', instantFeedback: 'Мгновенное объяснение', noPressure: 'Без оценок', generalKnowledge: 'ОБЩИЕ ЗНАНИЯ', selectAnswer: 'Выбери один правильный ответ', checkAnswer: 'Проверить ответ', nextQuestion: 'Следующий вопрос', finishQuiz: 'Посмотреть результат', quizComplete: 'ТЕСТ ЗАВЕРШЁН', tryAgain: 'Пройти ещё раз', yourScore: 'Твой результат', resultExcellent: 'Отличная работа!', resultGood: 'Хороший результат!', resultPractice: 'Продолжай учиться!', resultExcellentText: 'Прекрасно! Ты правильно ответил на большинство вопросов.', resultGoodText: 'Хорошая работа! Ещё немного практики — и результат станет лучше.', resultPracticeText: 'Это только начало. Посмотри ошибки и попробуй ещё раз.', correctLabel: 'Правильный ответ!', incorrectLabel: 'Есть возможность узнать больше.', feedbackChoose: 'Сначала выбери вариант ответа.',
    contactEyebrow: 'МЫ ВСЕГДА НА СВЯЗИ', contactTitle: 'Есть вопрос? <span>Напиши нам.</span>', contactLead: 'Оставь предложение, вопрос или отзыв. Нам важно мнение каждого ученика.', getInTouch: 'КОНТАКТНАЯ ИНФОРМАЦИЯ', contactPanelTitle: 'Давай общаться.', contactPanelText: 'Будем рады вопросам и предложениям о нашей образовательной платформе.', emailLabel: 'Электронная почта', workingHours: 'Часы работы', workingHoursValue: 'Пн–Пт, 09:00–18:00', contactNote: 'Это демонстрационная версия учебного проекта. Сообщение не отправляется на настоящий сервер.', sendMessage: 'Отправить сообщение', formIntro: 'Заполни форму ниже и расскажи, что ты хотел бы нам сообщить.', formName: 'Имя и фамилия', formEmail: 'Электронная почта', formTopic: 'Тема сообщения', selectTopic: 'Выбери тему', topicCourse: 'Вопрос о курсах', topicTechnical: 'Техническая проблема', topicSuggestion: 'Предложение', topicOther: 'Другой вопрос', formMessage: 'Сообщение', sendButton: 'Отправить сообщение', formPrivacy: 'Информация используется только для проверки этой демонстрационной формы.', namePlaceholder: 'Введи своё имя', emailPlaceholder: 'you@example.com', messagePlaceholder: 'Напиши сообщение здесь...', formSuccess: 'Спасибо! Форма успешно проверена. В демонстрационной версии сообщение не отправляется на сервер.', courseSelectedPrefix: 'Выбран курс: ', courseSelectedSuffix: '. Можешь сообщить о своём интересе через страницу контактов.', artLabTitle: 'IT-лаборатория', artLabSubtitle: 'Цифровые навыки', artProjectTitle: 'Проектная работа', artProjectSubtitle: 'Обучение на практике', artPracticeTitle: 'Практика', artPracticeSubtitle: 'Применение знаний', campusCaption: 'ЗНАНИЯ · ТЕХНОЛОГИИ · ПРОФЕССИЯ'
  },
  en: {
    brandTagline: 'Your path to knowledge', navHome: 'Home', navCourses: 'Courses', navTests: 'Quizzes', navContact: 'Contact', chooseLanguage: 'Choose language',
    heroEyebrow: 'A LEARNING PLATFORM FOR COLLEGE STUDENTS', heroTitle: 'Build your knowledge.<br><span>Shape your professional future.</span>', heroDescription: 'Connect theory with practice: watch video lessons, solve challenging tasks, and develop the skills you need for your future profession.', exploreCourses: 'Explore courses', tryQuiz: 'Check your knowledge', heroCommunity: 'Made for college students', heroCommunitySub: 'theory, practice and digital skills in one place', artDailyGoal: 'Daily goal', artCompleted: 'Completed!', artMyProgress: 'MY PROGRESS', artWeeklyProgress: 'Learning results this week', dayMon: 'Mon', dayTue: 'Tue', dayWed: 'Wed', dayThu: 'Thu', dayFri: 'Fri', daySat: 'Sat', daySun: 'Sun', artMathCourse: 'Mathematics', artLessonDone: '8 of 12 lessons', artGreatWork: 'Well done!', artStreak: 'You studied 3 days in a row',
    statLanguages: 'learning languages', statAccess: 'available anytime', statFlexible: 'learning courses', statCuriosity: 'continuous growth', whyUs: 'DESIGNED FOR COLLEGE LEARNING', featuresTitle: 'Tools for your <span>professional growth</span>', featuresDescription: 'Build your knowledge with learning materials and practical activities.', featureOneTitle: 'Structured courses', featureOneText: 'Work through topics in mathematics, physics, programming and other learning areas.', learnMore: 'Learn more', featureTwoTitle: 'Practical assignments', featureTwoText: 'Complete lesson tasks, check your answers and keep track of your learning progress.', startTesting: 'Start a quiz', featureThreeTitle: 'Flexible digital learning', featureThreeText: 'Choose one of three languages and study on your phone or computer whenever it suits you.', choosePath: 'Choose a path', readyToStart: 'TAKE A STEP TOWARD YOUR FUTURE CAREER', ctaTitle: 'New knowledge opens doors to professional opportunities.', ctaText: 'Choose a learning path and start developing your skills with Bilim Online.', findCourse: 'Browse courses', footerText: 'Knowledge is the foundation of a professional future.',
    coursesEyebrow: 'GROW YOUR KNOWLEDGE', coursesTitle: 'Choose a <span>course for you</span>', coursesLead: 'Learn school subjects through clear lessons and practical activities.', allCourses: 'All courses', courseCount: 'Choose a subject that interests you', filterAll: 'All', filterStem: 'STEM', filterHumanities: 'Humanities', filterSkills: 'Skills', categoryMath: 'Mathematics', categoryPhysics: 'Physics', categoryProgramming: 'Programming', categoryKazakh: 'Kazakh language', categoryHistory: 'Kazakhstan history', categorySkills: 'Study skills', levelBeginner: 'Beginner', levelIntermediate: 'Intermediate', levelAll: 'All levels', duration4: '4 lessons', duration5: '5 lessons', duration6: '6 lessons', duration7: '7 lessons', duration8: '8 lessons', courseMathTitle: 'Mathematical literacy', courseMathText: 'Solve problems, understand formulas, and build logical thinking.', coursePhysicsTitle: 'Physics in everyday life', coursePhysicsText: 'Explore motion, force, energy, and the laws of nature.', courseCodeTitle: 'Start coding', courseCodeText: 'Learn algorithms and JavaScript basics through small projects.', courseKazakhTitle: 'Improve your Kazakh', courseKazakhText: 'Build grammar, vocabulary, and confident writing skills.', courseHistoryTitle: 'A journey through Kazakhstan history', courseHistoryText: 'Explore important eras, historical figures, and events.', courseSkillsTitle: 'Effective study methods', courseSkillsText: 'Plan your time, improve recall, and set useful goals.', courseIncludes: 'Video · practice', chooseCourse: 'Open course', noCourses: 'There are no courses in this category yet.',
    testsEyebrow: 'CHECK YOUR KNOWLEDGE', testsTitle: 'A small quiz, <span>a big result</span>', testsLead: 'Answer 5 questions to check your knowledge. You will get an explanation after every answer.', miniChallenge: 'A QUICK KNOWLEDGE CHECK', quizAsideTitle: 'Give it a try — you can do it!', quizAsideText: 'Take your time. Even a wrong answer is a chance to learn something new.', fiveQuestions: '5 questions', instantFeedback: 'Instant explanations', noPressure: 'No grades', generalKnowledge: 'GENERAL KNOWLEDGE', selectAnswer: 'Choose one correct answer', checkAnswer: 'Check answer', nextQuestion: 'Next question', finishQuiz: 'See result', quizComplete: 'QUIZ COMPLETE', tryAgain: 'Try again', yourScore: 'Your score', resultExcellent: 'Excellent work!', resultGood: 'Good result!', resultPractice: 'Keep learning!', resultExcellentText: 'Great job! You answered most of the questions correctly.', resultGoodText: 'Nice work! A little more practice can improve your result.', resultPracticeText: 'This is just the beginning. Review the explanations and give it another try.', correctLabel: 'That is correct!', incorrectLabel: 'There is more to learn.', feedbackChoose: 'Choose an answer first.',
    contactEyebrow: 'WE ARE HERE TO HELP', contactTitle: 'Have a question? <span>Write to us.</span>', contactLead: 'Share a suggestion, question, or comment. Every student’s feedback matters to us.', getInTouch: 'CONTACT INFORMATION', contactPanelTitle: 'Let’s talk.', contactPanelText: 'We welcome your questions and ideas about the learning platform.', emailLabel: 'Email', workingHours: 'Office hours', workingHoursValue: 'Mon–Fri, 09:00–18:00', contactNote: 'This is a demonstration version of a student project. Messages are not sent to a live server.', sendMessage: 'Send a message', formIntro: 'Fill in the form below and tell us what is on your mind.', formName: 'Full name', formEmail: 'Email address', formTopic: 'Message topic', selectTopic: 'Choose a topic', topicCourse: 'Course question', topicTechnical: 'Technical issue', topicSuggestion: 'Suggestion', topicOther: 'Other question', formMessage: 'Message', sendButton: 'Send message', formPrivacy: 'Your information is used only to validate this demo form.', namePlaceholder: 'Enter your name', emailPlaceholder: 'you@example.com', messagePlaceholder: 'Write your message here...', formSuccess: 'Thank you! The form was validated successfully. This demo does not send messages to a server.', courseSelectedPrefix: 'Selected course: ', courseSelectedSuffix: '. You can register your interest through the contact page.', artLabTitle: 'IT lab', artLabSubtitle: 'Digital skills', artProjectTitle: 'Project work', artProjectSubtitle: 'Learn by doing', artPracticeTitle: 'Practice', artPracticeSubtitle: 'Apply your knowledge', campusCaption: 'KNOWLEDGE · TECHNOLOGY · CAREER'
  }
};

const courseNames = {
  kk: { math: 'Математикалық сауаттылық', physics: 'Физика күнделікті өмірде', code: 'Кодтауды баста', kazakh: 'Қазақ тілін жетілдіру', history: 'Қазақстан тарихына саяхат', skills: 'Тиімді оқу әдістері' },
  ru: { math: 'Математическая грамотность', physics: 'Физика в повседневной жизни', code: 'Начни программировать', kazakh: 'Совершенствуй казахский язык', history: 'Путешествие по истории Казахстана', skills: 'Эффективные методы обучения' },
  en: { math: 'Mathematical literacy', physics: 'Physics in everyday life', code: 'Start coding', kazakh: 'Improve your Kazakh', history: 'A journey through Kazakhstan history', skills: 'Effective study methods' }
};

const courseUi = {
  kk: {
    program: 'Курс бағдарламасы', progress: 'Орындалуы', lesson: 'Сабақты оқу',
    markDone: 'Сабақты аяқтадым', done: 'Орындалды', close: 'Жабу',
    module: 'сабақ', completed: 'сабақ орындалды', intro: 'Бұл курста тақырыптарды ретімен меңгеріп, әр бөлімдегі шағын тапсырманы орында.',
    lessonDoneToast: 'Сабақ аяқталды. Прогресс сақталды.', reopen: 'Сабақты қайта оқу', videoTitle: 'Бейнесабақ', videoOpen: 'YouTube-та ашу', videoNote: 'Видеоны қарап, төмендегі тапсырманы орында.', taskTitle: 'Күрделірек тапсырма', taskCheck: 'Жауапты тексеру', taskCorrect: 'Дұрыс! Түсіндірме:', taskIncorrect: 'Әлі дұрыс емес. Түсіндірме:', taskChoose: 'Алдымен бір жауапты таңда.', taskPending: 'Тапсырманы дұрыс орындасаң, сабақты аяқтай аласың.'
  },
  ru: {
    program: 'Программа курса', progress: 'Прогресс', lesson: 'Открыть урок',
    markDone: 'Отметить урок завершённым', done: 'Выполнено', close: 'Закрыть',
    module: 'урок', completed: 'уроков завершено', intro: 'Изучай темы по порядку и выполняй небольшое практическое задание в каждом разделе.',
    lessonDoneToast: 'Урок завершён. Прогресс сохранён.', reopen: 'Открыть урок снова', videoTitle: 'Видеоурок', videoOpen: 'Открыть на YouTube', videoNote: 'Посмотри видео и выполни задание ниже.', taskTitle: 'Задание повышенной сложности', taskCheck: 'Проверить ответ', taskCorrect: 'Верно! Объяснение:', taskIncorrect: 'Пока неверно. Объяснение:', taskChoose: 'Сначала выбери один ответ.', taskPending: 'Чтобы завершить урок, сначала правильно выполни задание.'
  },
  en: {
    program: 'Course outline', progress: 'Progress', lesson: 'Open lesson',
    markDone: 'Mark lesson complete', done: 'Completed', close: 'Close',
    module: 'lesson', completed: 'lessons completed', intro: 'Work through the topics in order and complete a short practice task in each section.',
    lessonDoneToast: 'Lesson completed. Progress saved.', reopen: 'Review lesson', videoTitle: 'Video lesson', videoOpen: 'Open on YouTube', videoNote: 'Watch the video, then complete the task below.', taskTitle: 'Challenge task', taskCheck: 'Check answer', taskCorrect: 'Correct! Explanation:', taskIncorrect: 'Not quite. Explanation:', taskChoose: 'Choose one answer first.', taskPending: 'Answer the task correctly before completing this lesson.'
  }
};

// Each course includes four short, self-contained lessons in Kazakh, Russian and English.
// A learner's completed lessons are stored locally in the browser.
const courseCurricula = {
  math: [
    ['Сандар және амалдар', 'Числа и действия', 'Numbers and operations', 'Қосу, азайту, көбейту және бөлуді қайтала. Мысал: 24 ÷ 6 = 4. Есеп шығарғанда амалдардың орындалу ретін сақта.', 'Повтори сложение, вычитание, умножение и деление. Пример: 24 ÷ 6 = 4. При решении соблюдай порядок действий.', 'Review addition, subtraction, multiplication and division. Example: 24 ÷ 6 = 4. Follow the order of operations.'],
    ['Жай бөлшектер', 'Обыкновенные дроби', 'Fractions', 'Бөлшек бүтіннің бөлігін көрсетеді. Мысалы, 1/2 — екі тең бөліктің біреуі. Алымы бөліктер санын, бөлімі бүтіннің неше бөлікке бөлінгенін білдіреді.', 'Дробь показывает часть целого. Например, 1/2 — одна из двух равных частей. Числитель показывает количество частей, знаменатель — на сколько частей разделено целое.', 'A fraction represents part of a whole. For example, 1/2 is one of two equal parts. The numerator counts parts and the denominator shows how many equal parts make the whole.'],
    ['Қарапайым теңдеулер', 'Простые уравнения', 'Simple equations', 'Теңдеудегі белгісіз санды табу керек. Мысал: x + 7 = 12 болса, екі жақтан да 7-ні азайтамыз. Демек, x = 5.', 'Нужно найти неизвестное число. Например, если x + 7 = 12, вычитаем 7 из обеих частей. Получаем x = 5.', 'Find the unknown number. If x + 7 = 12, subtract 7 from both sides. Therefore, x = 5.'],
    ['Геометрия негіздері', 'Основы геометрии', 'Geometry basics', 'Периметр — фигура қабырғалары ұзындықтарының қосындысы. Тіктөртбұрыштың периметрі: P = 2 × (ұзындығы + ені). Өлшем бірліктерін бірдей қолдан.', 'Периметр — сумма длин сторон фигуры. Периметр прямоугольника: P = 2 × (длина + ширина). Используй одинаковые единицы измерения.', 'Perimeter is the sum of a shape’s side lengths. Rectangle perimeter: P = 2 × (length + width). Use consistent units.']
  ],
  physics: [
    ['Қозғалыс және жылдамдық', 'Движение и скорость', 'Motion and speed', 'Жылдамдық жүрілген жолды уақытқа бөлу арқылы табылады: v = s / t. Егер 100 метрді 20 секундта жүрсең, жылдамдық 5 м/с болады.', 'Скорость равна пути, делённому на время: v = s / t. Если пройти 100 метров за 20 секунд, скорость составит 5 м/с.', 'Speed equals distance divided by time: v = s / t. Covering 100 metres in 20 seconds gives a speed of 5 m/s.'],
    ['Күш және қозғалыс', 'Сила и движение', 'Force and motion', 'Күш дененің қозғалысын немесе пішінін өзгерте алады. Күштің өлшем бірлігі — ньютон (Н). Күштің бағыты да маңызды.', 'Сила может изменить движение или форму тела. Единица силы — ньютон (Н). Важно учитывать и направление силы.', 'A force can change an object’s motion or shape. Force is measured in newtons (N), and its direction matters.'],
    ['Энергия түрлері', 'Виды энергии', 'Forms of energy', 'Энергияның механикалық, жылулық, электрлік және жарық сияқты түрлері бар. Энергия бір түрден екінші түрге ауыса алады.', 'Существуют механическая, тепловая, электрическая, световая и другие формы энергии. Энергия может переходить из одной формы в другую.', 'Energy exists in mechanical, thermal, electrical, light and other forms. It can be transformed from one form to another.'],
    ['Тәжірибе және бақылау', 'Эксперимент и наблюдение', 'Experiments and observation', 'Тәжірибе жасағанда бір уақытта бір шартты өзгертіп, нәтижені жаз. Өлшем бірлігін көрсетіп, қорытындыңды бақылау деректеріне сүйеніп жаса.', 'Во время эксперимента меняй одно условие за раз и записывай результат. Указывай единицы измерения и делай вывод по наблюдениям.', 'When experimenting, change one condition at a time and record the result. Include units and base your conclusion on observations.']
  ],
  code: [
    ['Алгоритм деген не?', 'Что такое алгоритм?', 'What is an algorithm?', 'Алгоритм — мақсатқа жету үшін орындалатын нақты қадамдар тізбегі. Мысалы, шай дайындаудың да өз реті бар: суды қайнату, шай салу, су құю.', 'Алгоритм — точная последовательность шагов для достижения цели. Например, у приготовления чая тоже есть порядок действий.', 'An algorithm is a precise sequence of steps to reach a goal. Even making tea follows a sequence: boil water, add tea, pour water.'],
    ['HTML: веб-бет құрылымы', 'HTML: структура страницы', 'HTML: page structure', 'HTML тақырып, абзац, сілтеме және сурет сияқты элементтерді белгілейді. Мысалы, <h1>Басты тақырып</h1> ең негізгі тақырыпты көрсетеді.', 'HTML задаёт элементы страницы: заголовки, абзацы, ссылки и изображения. Например, <h1>Главный заголовок</h1> создаёт заголовок первого уровня.', 'HTML defines page elements such as headings, paragraphs, links and images. For example, <h1>Main heading</h1> creates a level-one heading.'],
    ['CSS арқылы безендіру', 'Оформление с помощью CSS', 'Styling with CSS', 'CSS веб-беттің түсін, қарпін, арақашықтығын және орналасуын басқарады. Мысалы, color: blue; мәтін түсін көк етеді.', 'CSS управляет цветами, шрифтами, отступами и расположением элементов. Например, color: blue; задаёт синий цвет текста.', 'CSS controls colours, fonts, spacing and layout. For example, color: blue; makes text blue.'],
    ['JavaScript интерактивтілігі', 'Интерактивность JavaScript', 'JavaScript interactivity', 'JavaScript батырманы басу, форманы тексеру және мазмұнды жаңарту сияқты әрекеттерді орындайды. Айнымалы мән сақтайды, ал функция белгілі бір жұмысты орындайды.', 'JavaScript обрабатывает нажатия кнопок, проверяет формы и обновляет содержимое. Переменная хранит значение, функция выполняет действие.', 'JavaScript handles button clicks, validates forms and updates content. A variable stores a value, and a function performs an action.']
  ],
  kazakh: [
    ['Сөз таптары', 'Части речи', 'Parts of speech', 'Қазақ тілінде зат есім заттың атын, сын есім сынын, етістік қимылын білдіреді. Мысалы: оқушы (зат есім), білімді (сын есім), оқиды (етістік).', 'В казахском языке имя существительное называет предмет, прилагательное обозначает признак, глагол — действие. Пример: оқушы, білімді, оқиды.', 'In Kazakh, nouns name things, adjectives describe qualities, and verbs express actions. Example: оқушы (student), білімді (knowledgeable), оқиды (studies).'],
    ['Сөйлем құрылысы', 'Строение предложения', 'Sentence structure', 'Сөйлем ойды білдіреді. Жазба тілде сөйлем бас әріптен басталып, соңына тиісті тыныс белгісі қойылады.', 'Предложение выражает законченную мысль. На письме оно начинается с заглавной буквы и заканчивается соответствующим знаком препинания.', 'A sentence expresses a complete thought. In writing, it starts with a capital letter and ends with the appropriate punctuation mark.'],
    ['Емле және тыныс белгілері', 'Орфография и пунктуация', 'Spelling and punctuation', 'Мәтінді тексергенде сөздердің дұрыс жазылуына, бас әріпке және үтірдің орнына назар аудар. Құрмалас сөйлемдерде тыныс белгісі мағынаға әсер етеді.', 'Проверяя текст, обращай внимание на правильное написание слов, заглавные буквы и запятые. В сложных предложениях пунктуация влияет на смысл.', 'When proofreading, check spelling, capitalisation and commas. In complex sentences, punctuation can affect meaning.'],
    ['Сауатты мәтін жазу', 'Грамотный текст', 'Writing clearly', 'Алдымен негізгі ойды анықта. Сөйлемдерді логикалық ретпен орналастыр, қайталанатын сөздерді азайт және соңында мәтінді қайта оқып шық.', 'Сначала определи главную мысль. Расположи предложения логично, избегай повторов и перечитай текст в конце.', 'Identify the main idea first. Arrange sentences logically, avoid unnecessary repetition and proofread the text.']
  ],
  history: [
    ['Тарихи дерек деген не?', 'Что такое исторический источник?', 'What is a historical source?', 'Тарихи дерек — өткен туралы мәлімет беретін зат, құжат, жазба немесе ауызша әңгіме. Деректі зерттегенде оның авторы мен жасалған уақытын анықта.', 'Исторический источник — предмет, документ, запись или устное свидетельство о прошлом. При изучении выясни автора и время создания.', 'A historical source is an object, document, record or oral account that provides information about the past. Identify its author and date.'],
    ['Ежелгі Қазақстан', 'Древний Казахстан', 'Ancient Kazakhstan', 'Қазақстан аумағында ежелгі адамдар өмір сүріп, аңшылықпен, терімшілікпен және кейін мал шаруашылығымен айналысқан. Археологиялық олжалар олардың өмірі туралы мәлімет береді.', 'На территории Казахстана жили древние люди, занимавшиеся охотой, собирательством, а позднее скотоводством. Археологические находки рассказывают об их жизни.', 'Ancient people lived in the territory of Kazakhstan, hunting and gathering before pastoralism developed. Archaeological finds help reconstruct their lives.'],
    ['Ұлы Жібек жолы', 'Великий шёлковый путь', 'The Silk Road', 'Ұлы Жібек жолы Шығыс пен Батысты байланыстырған сауда жолдарының жүйесі болды. Ол арқылы тауарлармен бірге білім, өнер және мәдени дәстүрлер де тарады.', 'Великий шёлковый путь был сетью торговых маршрутов между Востоком и Западом. По нему распространялись не только товары, но и знания, искусство и традиции.', 'The Silk Road was a network of trade routes connecting East and West. Along with goods, knowledge, art and cultural traditions travelled across it.'],
    ['Тарихты кезеңдерге бөлу', 'Исторические периоды', 'Historical periods', 'Тарихшылар уақытты кезеңдерге бөліп зерттейді. Оқиғалардың себептерін, барысын және салдарын салыстыру өткенді терең түсінуге көмектеседі.', 'Историки изучают прошлое по периодам. Сравнение причин, хода и последствий событий помогает лучше понять историю.', 'Historians divide the past into periods. Comparing causes, events and consequences helps us understand history more deeply.']
  ],
  skills: [
    ['Оқу мақсатын қою', 'Постановка учебной цели', 'Setting a learning goal', 'Мақсат нақты әрі өлшенетін болсын. Мысалы, «математика оқу» деудің орнына «бүгін 10 теңдеу шығару» деп жоспарла.', 'Цель должна быть конкретной и измеримой. Вместо «учить математику» запланируй «сегодня решить 10 уравнений».', 'Make your goal specific and measurable. Instead of “study maths”, plan to “solve 10 equations today”.'],
    ['Уақытты жоспарлау', 'Планирование времени', 'Planning your time', 'Үлкен тапсырманы шағын бөліктерге бөл. 25 минут зейін қойып оқып, қысқа үзіліс жасауға болады. Күн соңында орындалған істерді белгіле.', 'Разделяй большую задачу на небольшие части. Можно заниматься 25 минут, затем делать короткий перерыв. В конце дня отмечай выполненное.', 'Break large tasks into smaller parts. Try focused 25-minute study sessions followed by short breaks, and review what you completed.'],
    ['Есте сақтауды жақсарту', 'Как лучше запоминать', 'Improving memory', 'Ақпаратты жай қайта оқи бермей, кітапты жауып өз сөзіңмен айтып көр. Қайталауды бірнеше күнге бөліп жоспарлау есте сақтауға көмектеседі.', 'Не просто перечитывай информацию: закрой книгу и перескажи своими словами. Повторение с интервалами помогает лучше запоминать.', 'Instead of rereading, close the book and explain the idea in your own words. Spaced repetition helps long-term memory.'],
    ['Өз нәтижесін бағалау', 'Оценка своего результата', 'Reviewing your progress', 'Сабақ соңында үш сұраққа жауап бер: нені үйрендім, не қиын болды, келесіде нені қайталаймын? Бұл келесі оқу мақсатын таңдауға көмектеседі.', 'В конце занятия ответь на три вопроса: что я узнал, что было трудно и что повторю в следующий раз? Это поможет выбрать следующую цель.', 'At the end of a session, ask: what did I learn, what was difficult, and what should I review next? Use the answers to set your next goal.']
  ]
};

// Selected educational videos. They are embedded through YouTube's official player;
// a direct YouTube link remains available if embedding is restricted by the owner.
const courseMedia = {
  math: { id: 'MJAOk3MZvEA', title: ['Теңдеулер жүйесі: бейнесабақ', 'Системы уравнений: видеоурок', 'Systems of equations: video lesson'], source: 'Daryn.kz онлайн сабақтары' },
  physics: { id: 'l_7IgmIFc2c', title: ['Жол, жылдамдық және уақыт', 'Путь, скорость и время', 'Distance, speed and time'], source: 'Daryn.kz — Edlight Physics' },
  code: { id: 'Zi-Q0t4gMC8', title: ['JavaScript негіздері және практика', 'Основы JavaScript и практика', 'JavaScript fundamentals and practice'], source: 'freeCodeCamp.org' },
  kazakh: { id: 'KvE0Xkl2vdE', title: ['Қазақ тілі: сөз таптары', 'Казахский язык: части речи', 'Kazakh language: parts of speech'], source: '№60 жалпы білім беретін орта мектеп' },
  history: { id: 'rLfSWlOqwDU', title: ['Ұлы Жібек жолы', 'Великий шёлковый путь', 'The Silk Road'], source: 'QAZBILIM TV' },
  skills: { id: 'PWEeyRmqCuc', title: ['Оқығанды қалай есте сақтау керек?', 'Как лучше запоминать прочитанное', 'How to remember what you read'], source: 'OZGER.ACADEMY' }
};

// One applied, multiple-choice challenge for each lesson. All prompt, options and
// feedback strings are localized in Kazakh, Russian and English.
const courseExercises = {
  math: [
    { q: ['Есепте: 3/4 − 1/6 = ?', 'Вычисли: 3/4 − 1/6 = ?', 'Calculate: 3/4 − 1/6 = ?'], options: [['7/12','7/12','7/12'], ['2/10','2/10','2/10'], ['1/2','1/2','1/2'], ['5/12','5/12','5/12']], correct: 0, explanation: ['Ортақ бөлім 12: 3/4 = 9/12, ал 1/6 = 2/12. Айырмасы — 7/12.', 'Общий знаменатель — 12: 3/4 = 9/12, а 1/6 = 2/12. Разность равна 7/12.', 'Use denominator 12: 3/4 = 9/12 and 1/6 = 2/12. The difference is 7/12.'] },
    { q: ['3x − 5 = 16 теңдеуін шеш. x нешеге тең?', 'Реши уравнение 3x − 5 = 16. Чему равен x?', 'Solve 3x − 5 = 16. What is x?'], options: [['5','5','5'], ['7','7','7'], ['9','9','9'], ['11','11','11']], correct: 1, explanation: ['Алдымен 5 қосамыз: 3x = 21. Екі жағын 3-ке бөлсек, x = 7.', 'Сначала прибавляем 5: 3x = 21. Делим обе части на 3 и получаем x = 7.', 'Add 5 to get 3x = 21, then divide both sides by 3. So x = 7.'] },
    { q: ['Тіктөртбұрыштың ұзындығы 12 см, ені 7 см. Периметрі қандай?', 'Длина прямоугольника 12 см, ширина 7 см. Чему равен периметр?', 'A rectangle is 12 cm long and 7 cm wide. What is its perimeter?'], options: [['19 см','19 см','19 cm'], ['38 см','38 см','38 cm'], ['84 см','84 см','84 cm'], ['24 см','24 см','24 cm']], correct: 1, explanation: ['Периметр: P = 2 × (12 + 7) = 38 см.', 'Периметр: P = 2 × (12 + 7) = 38 см.', 'Perimeter: P = 2 × (12 + 7) = 38 cm.'] },
    { q: ['250 санының 40%-ын тап.', 'Найди 40% от числа 250.', 'Find 40% of 250.'], options: [['40','40','40'], ['80','80','80'], ['100','100','100'], ['125','125','125']], correct: 2, explanation: ['40% = 0,4. Сондықтан 250 × 0,4 = 100.', '40% = 0,4. Поэтому 250 × 0,4 = 100.', '40% = 0.4, so 250 × 0.4 = 100.'] }
  ],
  physics: [
    { q: ['Автобус 2,5 сағатта 180 км жүрді. Орташа жылдамдығы қандай?', 'Автобус прошёл 180 км за 2,5 часа. Какова средняя скорость?', 'A bus travels 180 km in 2.5 hours. What is its average speed?'], options: [['45 км/сағ','45 км/ч','45 km/h'], ['72 км/сағ','72 км/ч','72 km/h'], ['75 км/сағ','75 км/ч','75 km/h'], ['90 км/сағ','90 км/ч','90 km/h']], correct: 1, explanation: ['v = s/t = 180 ÷ 2,5 = 72 км/сағ.', 'v = s/t = 180 ÷ 2,5 = 72 км/ч.', 'v = distance ÷ time = 180 ÷ 2.5 = 72 km/h.'] },
    { q: ['Массасы 4 кг дене 3 м/с² үдеумен қозғалады. Қорытқы күш қандай?', 'Тело массой 4 кг движется с ускорением 3 м/с². Чему равна сила?', 'A 4 kg object accelerates at 3 m/s². What is the net force?'], options: [['7 Н','7 Н','7 N'], ['12 Н','12 Н','12 N'], ['1,3 Н','1,3 Н','1.3 N'], ['24 Н','24 Н','24 N']], correct: 1, explanation: ['Ньютонның екінші заңы: F = ma = 4 × 3 = 12 Н.', 'Второй закон Ньютона: F = ma = 4 × 3 = 12 Н.', 'Newton’s second law: F = ma = 4 × 3 = 12 N.'] },
    { q: ['Массасы 2 кг зат 5 м биіктікте тұр. g = 10 м/с² болса, потенциалдық энергиясы қандай?', 'Тело массой 2 кг находится на высоте 5 м. Если g = 10 м/с², какова потенциальная энергия?', 'A 2 kg object is 5 m high. If g = 10 m/s², what is its potential energy?'], options: [['20 Дж','20 Дж','20 J'], ['50 Дж','50 Дж','50 J'], ['100 Дж','100 Дж','100 J'], ['250 Дж','250 Дж','250 J']], correct: 2, explanation: ['Eₚ = mgh = 2 × 10 × 5 = 100 Дж.', 'Eₚ = mgh = 2 × 10 × 5 = 100 Дж.', 'Eₚ = mgh = 2 × 10 × 5 = 100 J.'] },
    { q: ['Дене 10 секундта 80 м, кейін 20 секундта 120 м жүрді. Барлық уақыттағы орташа жылдамдық қандай?', 'Тело прошло 80 м за 10 с, затем 120 м за 20 с. Какова средняя скорость за всё время?', 'An object travels 80 m in 10 s, then 120 m in 20 s. What is its average speed overall?'], options: [['5 м/с','5 м/с','5 m/s'], ['6,67 м/с','6,67 м/с','6.67 m/s'], ['10 м/с','10 м/с','10 m/s'], ['20 м/с','20 м/с','20 m/s']], correct: 1, explanation: ['Жалпы жол 200 м, уақыт 30 с. v = 200 ÷ 30 ≈ 6,67 м/с.', 'Общий путь — 200 м, время — 30 с. v = 200 ÷ 30 ≈ 6,67 м/с.', 'Total distance is 200 m and total time is 30 s. v = 200 ÷ 30 ≈ 6.67 m/s.'] }
  ],
  code: [
    { q: ['JavaScript кодынан қандай сан шығады? let count = 3; count += 2; console.log(count);', 'Какое число выведет код? let count = 3; count += 2; console.log(count);', 'What number does this code print? let count = 3; count += 2; console.log(count);'], options: [['3','3','3'], ['5','5','5'], ['6','6','6'], ['32','32','32']], correct: 1, explanation: ['+= 2 айнымалының мәніне 2 қосады: 3 + 2 = 5.', 'Оператор += 2 прибавляет 2 к текущему значению: 3 + 2 = 5.', 'The += 2 operator adds 2 to the current value: 3 + 2 = 5.'] },
    { q: ['HTML-де басқа бетке өтетін сілтеме жасау үшін қай тег қолданылады?', 'Какой HTML-тег создаёт ссылку на другую страницу?', 'Which HTML tag creates a link to another page?'], options: [['<link>','<link>','<link>'], ['<a>','<a>','<a>'], ['<href>','<href>','<href>'], ['<p>','<p>','<p>']], correct: 1, explanation: ['Сілтеме <a href="...">Мәтін</a> түрінде жазылады.', 'Ссылка записывается так: <a href="...">Текст</a>.', 'A link is written as <a href="...">Text</a>.'] },
    { q: ['CSS-тегі class="card" элементін таңдайтын селектор қайсы?', 'Какой CSS-селектор выбирает элемент с class="card"?', 'Which CSS selector targets an element with class="card"?'], options: [['#card','#card','#card'], ['.card','.card','.card'], ['card','card','card'], ['*card','*card','*card']], correct: 1, explanation: ['CSS-те класс нүктемен белгіленеді: .card. Ал #card — id селекторы.', 'Класс в CSS обозначается точкой: .card. А #card — селектор id.', 'A CSS class starts with a dot: .card. The #card selector targets an id.'] },
    { q: ['function add(a, b) { return a + b; } өрнегінде add(2, 4) не қайтарады?', 'Что вернёт add(2, 4) в функции function add(a, b) { return a + b; }?', 'What does add(2, 4) return in function add(a, b) { return a + b; }?'], options: [['2','2','2'], ['4','4','4'], ['6','6','6'], ['8','8','8']], correct: 2, explanation: ['Функция екі аргументті қосып қайтарады: 2 + 4 = 6.', 'Функция складывает два аргумента: 2 + 4 = 6.', 'The function returns the sum of its two arguments: 2 + 4 = 6.'] }
  ],
  kazakh: [
    { q: ['«Білімді оқушы күрделі есепті шығарды» сөйлеміндегі «білімді» сөзі қай сөз табы?', 'К какой части речи относится слово «білімді» в предложении «Білімді оқушы күрделі есепті шығарды»?', 'Which part of speech is “білімді” in the sentence “Білімді оқушы күрделі есепті шығарды”?'], options: [['Зат есім','Имя существительное','Noun'], ['Сын есім','Имя прилагательное','Adjective'], ['Етістік','Глагол','Verb'], ['Үстеу','Наречие','Adverb']], correct: 1, explanation: ['«Білімді» оқушының белгісін білдіріп, қандай? деген сұраққа жауап береді. Сондықтан бұл — сын есім.', '«Білімді» обозначает признак ученика и отвечает на вопрос «какой?». Это прилагательное.', '“Білімді” describes the student and answers “what kind?”. It is an adjective.'] },
    { q: ['Қай сөйлемде тыныс белгісі дұрыс қойылған?', 'В каком предложении правильно расставлены знаки препинания?', 'Which sentence has correct punctuation?'], options: [['Мен тапсырманы орындадым бірақ тексермедім.','Мен тапсырманы орындадым бірақ тексермедім.','Мен тапсырманы орындадым бірақ тексермедім.'], ['Мен тапсырманы орындадым, бірақ тексермедім.','Мен тапсырманы орындадым, бірақ тексермедім.','Мен тапсырманы орындадым, бірақ тексермедім.'], ['Мен, тапсырманы орындадым бірақ тексермедім.','Мен, тапсырманы орындадым бірақ тексермедім.','Мен, тапсырманы орындадым бірақ тексермедім.'], ['Мен тапсырманы, орындадым бірақ тексермедім.','Мен тапсырманы, орындадым бірақ тексермедім.','Мен тапсырманы, орындадым бірақ тексермедім.']], correct: 1, explanation: ['Қарсылықты жалғаулық «бірақ» алдында құрмалас сөйлем бөліктерін бөліп, үтір қойылады.', 'Перед противительным союзом «бірақ» между частями сложного предложения ставится запятая.', 'A comma separates the clauses before the contrasting conjunction “бірақ” (“but”).'] },
    { q: ['«Мектепке барамын» сөйлеміндегі «мектепке» сөзі қай септікте тұр?', 'В каком падеже стоит слово «мектепке» в предложении «Мектепке барамын»?', 'Which grammatical case is “мектепке” in “Мектепке барамын” (“I go to school”)?'], options: [['Атау септік','Именительный падеж','Nominative'], ['Ілік септік','Родительный падеж','Genitive'], ['Барыс септік','Дательный падеж','Dative'], ['Жатыс септік','Местный падеж','Locative']], correct: 2, explanation: ['-ке жалғауы бағытты білдіреді; бұл — барыс септігінің жалғауы.', 'Окончание -ке указывает направление; это форма дательного падежа.', 'The suffix -ке indicates direction and marks the dative case.'] },
    { q: ['«Кітап оқу сөздік қорды молайтады. Ол ойды жүйелі жеткізуге көмектеседі» мәтінінің негізгі ойы қандай?', 'Какова основная мысль текста: «Чтение расширяет словарный запас и помогает последовательно выражать мысли»?', 'What is the main idea of the text: “Reading expands vocabulary and helps express ideas clearly”?'], options: [['Кітап тек көңіл көтеру үшін керек.','Книги нужны только для развлечения.','Books are only for entertainment.'], ['Кітап оқу тіл мен ойды дамытуға көмектеседі.','Чтение помогает развивать речь и мышление.','Reading helps develop language and thinking.'], ['Кітапты тез оқу маңызды.','Важно читать книги быстро.','Reading books quickly is important.'], ['Сөздік қордың маңызы жоқ.','Словарный запас не важен.','Vocabulary does not matter.']], correct: 1, explanation: ['Екі сөйлем де кітап оқудың сөздік қорды және ойды жеткізу дағдысын дамытатынын айтады.', 'Оба предложения показывают, что чтение развивает словарный запас и умение выражать мысли.', 'Both sentences show that reading builds vocabulary and improves the ability to express ideas.'] }
  ],
  history: [
    { q: ['Ұлы Жібек жолының тарихи маңызын қай жауап толық сипаттайды?', 'Какой ответ наиболее полно описывает историческое значение Великого шёлкового пути?', 'Which answer best describes the historical importance of the Silk Road?'], options: [['Тек әскери жорықтар жолы болды.','Это был только маршрут военных походов.','It was only a route for military campaigns.'], ['Шығыс пен Батыс арасында тауарлар мен мәдени ықпалды таратты.','Он связывал Восток и Запад торговлей и культурным обменом.','It connected East and West through trade and cultural exchange.'], ['Тек теңіз арқылы өтті.','Он проходил только по морю.','It ran only by sea.'], ['Тек бір қаланың ішінде қолданылды.','Он использовался только внутри одного города.','It was used only within one city.']], correct: 1, explanation: ['Бұл жолдар тауарлармен қатар білімнің, діндердің, технологиялар мен мәдени дәстүрлердің таралуына ықпал етті.', 'По этим маршрутам распространялись не только товары, но и знания, религии, технологии и культурные традиции.', 'The routes moved not only goods, but also knowledge, religions, technologies and cultural traditions.'] },
    { q: ['Археологиялық қазба кезінде табылған тиын мен қыш ыдыс қандай дерекке жатады?', 'К какому типу источников относятся монета и керамический сосуд, найденные при раскопках?', 'What type of historical source are a coin and a ceramic vessel found during excavation?'], options: [['Заттай дерек / вещественный источник / material source','Заттай дерек','Material source'], ['Тек ауызша дерек / только устное свидетельство / oral source only','Ауызша дерек','Oral source only'], ['Көркем шығарма / художественное произведение / fiction','Көркем шығарма','Fiction'], ['Қазіргі болжам / современное предположение / modern guess','Болжам','Modern guess']], correct: 0, explanation: ['Тиын мен қыш ыдыс — өткен дәуірден сақталған заттар, сондықтан заттай тарихи деректерге жатады.', 'Монета и сосуд — сохранившиеся предметы прошлого, то есть вещественные исторические источники.', 'A coin and a vessel are surviving objects from the past, so they are material historical sources.'] },
    { q: ['Тарихи оқиғаның себебін анықтау үшін ең дұрыс тәсіл қайсы?', 'Как лучше определить причины исторического события?', 'What is the best way to investigate the causes of a historical event?'], options: [['Бір ғана қысқа пікірге сену.','Полагаться на одно краткое мнение.','Rely on a single brief opinion.'], ['Оқиғаның күнін ғана жаттау.','Запомнить только дату события.','Memorize only the date.'], ['Бірнеше деректі салыстырып, авторы мен уақытын тексеру.','Сравнить несколько источников и проверить их авторов и даты.','Compare several sources and check their authors and dates.'], ['Қазіргі көзқарасты өткенге өзгеріссіз қолдану.','Без изменений переносить современные взгляды в прошлое.','Apply modern views to the past without context.']], correct: 2, explanation: ['Деректерді салыстыру біржақтылықты байқауға және оқиғаның себеп-салдарын дәлірек түсінуге көмектеседі.', 'Сравнение источников помогает заметить предвзятость и точнее понять причины и последствия.', 'Comparing sources helps identify bias and understand causes and consequences more accurately.'] },
    { q: ['Ортағасырлық қалалардың сауда жолдарының бойында дамуына не көбірек әсер етті?', 'Что особенно способствовало развитию средневековых городов вдоль торговых путей?', 'What especially supported the growth of medieval towns along trade routes?'], options: [['Сауда, қолөнер және керуендерге қызмет көрсету.','Торговля, ремёсла и обслуживание караванов.','Trade, crafts, and services for travelling caravans.'], ['Барлық сауданың тыйым салынуы.','Запрет всей торговли.','A ban on all trade.'], ['Қалалардың басқа өңірлерден оқшаулануы.','Изоляция городов от других регионов.','Isolation from other regions.'], ['Жолдардың мүлде болмауы.','Полное отсутствие дорог.','The complete absence of roads.']], correct: 0, explanation: ['Сауда керуендері сұраныс қалыптастырды; соның нәтижесінде базарлар, шеберханалар мен қызмет түрлері дамыды.', 'Караваны создавали спрос, благодаря чему развивались рынки, мастерские и разные услуги.', 'Caravans created demand, helping markets, workshops and services develop.'] }
  ],
  skills: [
    { q: ['Қай әрекет белсенді еске түсіру (active recall) әдісіне жатады?', 'Какое действие относится к активному воспроизведению (active recall)?', 'Which action is an example of active recall?'], options: [['Жазбаны қайта-қайта көзбен оқу.','Многократно перечитывать конспект.','Reread notes repeatedly.'], ['Кітапты жауып, тақырыпты өз сөзіңмен еске түсіру.','Закрыть книгу и пересказать тему по памяти.','Close the book and recall the topic from memory.'], ['Тек мәтінді маркермен бояу.','Только выделять текст маркером.','Only highlight the text.'], ['Бірден келесі тақырыпқа өту.','Сразу перейти к следующей теме.','Move to the next topic immediately.']], correct: 1, explanation: ['Белсенді еске түсіруде ақпаратқа қарамай, оны жадтан қайта жаңғыртуға тырысасың.', 'При активном воспроизведении ты пытаешься извлечь информацию из памяти без подсказки.', 'Active recall means retrieving information from memory without looking at the notes.'] },
    { q: ['Аралықпен қайталау үшін қай жоспар тиімдірек?', 'Какой график лучше подходит для интервального повторения?', 'Which plan best uses spaced repetition?'], options: [['Барлығын тек емтихан алдындағы түнде оқу.','Учить всё только в ночь перед экзаменом.','Study everything only the night before the exam.'], ['Бір рет оқып, қайта оралмау.','Прочитать один раз и не возвращаться.','Read once and never revisit it.'], ['Бүгін, ертең, бірнеше күннен кейін және бір аптадан соң қайталау.','Повторить сегодня, завтра, через несколько дней и через неделю.','Review today, tomorrow, in a few days, and again in a week.'], ['Бір сағат бойы тоқтаусыз қайталау.','Повторять без перерыва целый час.','Repeat continuously for an hour.']], correct: 2, explanation: ['Қайталауды уақыт аралықтарымен бөлу білімді ұзақ мерзімді жадта бекітуге көмектеседі.', 'Повторение с интервалами помогает закрепить знания в долговременной памяти.', 'Spacing reviews over time helps strengthen long-term retention.'] },
    { q: ['Помодоро әдісінің кең тараған бастапқы үлгісі қайсы?', 'Как выглядит распространённый базовый вариант метода Pomodoro?', 'What is a common basic Pomodoro interval?'], options: [['25 минут оқу, 5 минут үзіліс.','25 минут работы, 5 минут перерыва.','25 minutes of focus, then a 5-minute break.'], ['5 минут оқу, 60 минут үзіліс.','5 минут работы, 60 минут перерыва.','5 minutes of work, then a 60-minute break.'], ['Үзіліссіз 3 сағат оқу.','Учиться 3 часа без перерыва.','Study for 3 hours without a break.'], ['Тек түнде оқу.','Учиться только ночью.','Study only at night.']], correct: 0, explanation: ['Кең тараған нұсқа 25 минут зейінді жұмыс пен 5 минуттық қысқа үзілісті алмастырады.', 'Распространённый вариант чередует 25 минут сосредоточенной работы и короткий 5-минутный перерыв.', 'A common version alternates 25 minutes of focused work with a short 5-minute break.'] },
    { q: ['Қай мақсат нақты әрі өлшенетін болып саналады?', 'Какая цель сформулирована конкретно и измеримо?', 'Which goal is specific and measurable?'], options: [['Математиканы жақсы оқу.','Хорошо учить математику.','Get better at maths.'], ['Бір күні көп тапсырма орындау.','Когда-нибудь выполнить много заданий.','Do many tasks someday.'], ['Бүгін 20 минут ішінде 5 теңдеу шығару.','Сегодня решить 5 уравнений за 20 минут.','Solve 5 equations in 20 minutes today.'], ['Көбірек тырысу.','Стараться больше.','Try harder.']], correct: 2, explanation: ['Мақсатта нақты әрекет, сан және уақыт бар, сондықтан нәтижені тексеруге болады.', 'В цели указаны конкретное действие, количество и срок, поэтому результат можно проверить.', 'The goal includes an action, a quantity and a time limit, so progress can be measured.'] }
  ]
};


const quizQuestions = {
  kk: [
    { question: 'Қазақстанның астанасы қай қала?', options: ['Астана', 'Алматы', 'Шымкент', 'Қарағанды'], correct: 0, explanation: 'Астана — Қазақстан Республикасының елордасы.' },
    { question: 'HTML не үшін қолданылады?', options: ['Веб-беттің құрылымын жасау үшін', 'Компьютерді зарядтау үшін', 'Суретті басып шығару үшін', 'Интернет жылдамдығын өлшеу үшін'], correct: 0, explanation: 'HTML веб-беттегі тақырыптар, мәтіндер, сілтемелер сияқты мазмұнның құрылымын белгілейді.' },
    { question: '7 × 8 нешеге тең?', options: ['54', '56', '64', '48'], correct: 1, explanation: '7-ні 8-ге көбейтсек, 56 шығады.' },
    { question: 'Қайсысы жаңартылатын энергия көзі?', options: ['Көмір', 'Мұнай', 'Күн энергиясы', 'Табиғи газ'], correct: 2, explanation: 'Күн энергиясы табиғи түрде қайта толығып отырады және жаңартылатын энергия көзі саналады.' },
    { question: 'Қай ғаламшарды «Қызыл ғаламшар» деп атайды?', options: ['Шолпан', 'Сатурн', 'Марс', 'Нептун'], correct: 2, explanation: 'Марстың бетінде темір оксиді бар шаң көп болғандықтан, ол қызғылт-қызыл болып көрінеді.' }
  ],
  ru: [
    { question: 'Какой город является столицей Казахстана?', options: ['Астана', 'Алматы', 'Шымкент', 'Караганда'], correct: 0, explanation: 'Астана — столица Республики Казахстан.' },
    { question: 'Для чего используется HTML?', options: ['Для создания структуры веб-страницы', 'Для зарядки компьютера', 'Для печати изображения', 'Для измерения скорости интернета'], correct: 0, explanation: 'HTML задаёт структуру содержимого веб-страницы: заголовки, текст, ссылки и другие элементы.' },
    { question: 'Сколько будет 7 × 8?', options: ['54', '56', '64', '48'], correct: 1, explanation: 'Если умножить 7 на 8, получится 56.' },
    { question: 'Что из перечисленного является возобновляемым источником энергии?', options: ['Уголь', 'Нефть', 'Солнечная энергия', 'Природный газ'], correct: 2, explanation: 'Солнечная энергия постоянно возобновляется естественным путём и относится к возобновляемым источникам.' },
    { question: 'Какую планету называют Красной планетой?', options: ['Венеру', 'Сатурн', 'Марс', 'Нептун'], correct: 2, explanation: 'Марс выглядит красноватым из-за пыли, содержащей оксид железа.' }
  ],
  en: [
    { question: 'Which city is the capital of Kazakhstan?', options: ['Astana', 'Almaty', 'Shymkent', 'Karaganda'], correct: 0, explanation: 'Astana is the capital city of the Republic of Kazakhstan.' },
    { question: 'What is HTML used for?', options: ['Structuring a web page', 'Charging a computer', 'Printing a picture', 'Measuring internet speed'], correct: 0, explanation: 'HTML defines the structure of web content, including headings, text, links, and other elements.' },
    { question: 'What is 7 × 8?', options: ['54', '56', '64', '48'], correct: 1, explanation: 'Seven multiplied by eight equals 56.' },
    { question: 'Which is a renewable energy source?', options: ['Coal', 'Oil', 'Solar energy', 'Natural gas'], correct: 2, explanation: 'Solar energy is naturally replenished and is considered a renewable energy source.' },
    { question: 'Which planet is known as the Red Planet?', options: ['Venus', 'Saturn', 'Mars', 'Neptune'], correct: 2, explanation: 'Mars looks reddish because its dust contains iron oxide.' }
  ]
};

let currentLanguage = 'kk';
let toastTimer;
const quizState = { index: 0, selected: null, answered: false, score: 0, finished: false };

function safeGet(key, fallback = null) {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
}
function safeSet(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Local storage may be disabled. */ }
}
function getText(key) { return (translations[currentLanguage] || translations.kk)[key] || key; }

function applyTranslations(language) {
  currentLanguage = translations[language] ? language : 'kk';
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    const value = getText(key);
    if (value !== key) element.innerHTML = value;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = getText(element.dataset.i18nPlaceholder);
  });
  const languageSelect = document.querySelector('#language-select');
  if (languageSelect) languageSelect.value = currentLanguage;
  const page = document.body.dataset.page;
  const pageTitleKeys = { home: 'navHome', courses: 'navCourses', tests: 'navTests', contact: 'navContact' };
  const pageTitle = getText(pageTitleKeys[page] || 'navHome');
  document.title = page === 'home' ? `Bilim Online — ${pageTitle}` : `${pageTitle} — Bilim Online`;
  if (document.querySelector('[data-quiz]')) renderQuiz();
}

function setTheme(theme) {
  const resolved = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = resolved;
  document.querySelectorAll('[data-theme-icon]').forEach((icon) => { icon.textContent = resolved === 'dark' ? '☀' : '☾'; });
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-label', resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    button.setAttribute('title', resolved === 'dark' ? 'Light mode' : 'Dark mode');
  });
  safeSet('bilimonline-theme', resolved);
}

function showToast(message) {
  const toast = document.querySelector('[data-toast]');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3600);
}

function setupNavigation() {
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-page-link]').forEach((link) => {
    if (link.dataset.pageLink === page) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const opened = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(opened));
      menuButton.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }
}

function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}

function setupCourseFilters() {
  const buttons = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-category]');
  if (!buttons.length || !cards.length) return;
  buttons.forEach((button) => button.addEventListener('click', () => {
    buttons.forEach((item) => item.classList.toggle('is-active', item === button));
    let shown = 0;
    cards.forEach((card) => {
      const visible = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter;
      card.hidden = !visible;
      if (visible) shown++;
    });
    const empty = document.querySelector('[data-empty-courses]');
    if (empty) empty.hidden = shown > 0;
  }));
  document.querySelectorAll('[data-course]').forEach((button) => button.addEventListener('click', () => {
    openCourse(button.dataset.course);
  }));
}

function openCourse(code) {
  const curriculum = courseCurricula[code];
  if (!curriculum) return;
  const lang = currentLanguage;
  const langIndex = lang === 'kk' ? 0 : lang === 'ru' ? 1 : 2;
  const ui = courseUi[lang] || courseUi.kk;
  const courseName = (courseNames[lang] || courseNames.kk)[code] || code;
  const media = courseMedia[code];
  const exercises = courseExercises[code] || [];
  const progressKey = `bilimonline-progress-${code}`;
  let completed = [];
  try {
    const stored = JSON.parse(safeGet(progressKey, '[]'));
    if (Array.isArray(stored)) completed = stored.filter((index) => Number.isInteger(index) && index >= 0 && index < curriculum.length);
  } catch { completed = []; }

  const dialog = document.createElement('dialog');
  dialog.className = 'course-dialog';
  dialog.setAttribute('aria-labelledby', 'course-dialog-title');
  const shell = document.createElement('div');
  shell.className = 'course-dialog-shell';

  const header = document.createElement('div');
  header.className = 'course-dialog-header';
  const headingWrap = document.createElement('div');
  const eyebrow = document.createElement('p');
  eyebrow.className = 'course-dialog-eyebrow';
  eyebrow.textContent = ui.program;
  const heading = document.createElement('h2');
  heading.id = 'course-dialog-title';
  heading.textContent = courseName;
  headingWrap.append(eyebrow, heading);
  const close = document.createElement('button');
  close.className = 'course-dialog-close';
  close.type = 'button';
  close.setAttribute('aria-label', ui.close);
  close.textContent = '×';
  close.addEventListener('click', () => dialog.close());
  header.append(headingWrap, close);

  const intro = document.createElement('p');
  intro.className = 'course-dialog-intro';
  intro.textContent = ui.intro;

  // Responsive embedded video with an explicit external fallback link.
  const videoSection = document.createElement('section');
  videoSection.className = 'course-video-section';
  const videoHeading = document.createElement('div');
  videoHeading.className = 'course-video-heading';
  const videoTitle = document.createElement('h3');
  videoTitle.textContent = ui.videoTitle;
  const videoNote = document.createElement('p');
  videoNote.textContent = ui.videoNote;
  videoHeading.append(videoTitle, videoNote);
  videoSection.appendChild(videoHeading);
  if (media) {
    const frameWrap = document.createElement('div');
    frameWrap.className = 'course-video-frame';
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(media.id)}`;
    frame.title = media.title[langIndex];
    frame.loading = 'lazy';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.setAttribute('allowfullscreen', '');
    frameWrap.appendChild(frame);
    const videoMeta = document.createElement('div');
    videoMeta.className = 'course-video-meta';
    const source = document.createElement('span');
    source.textContent = `${media.title[langIndex]} · ${media.source}`;
    const external = document.createElement('a');
    external.href = `https://www.youtube.com/watch?v=${encodeURIComponent(media.id)}`;
    external.target = '_blank';
    external.rel = 'noopener noreferrer';
    external.textContent = ui.videoOpen;
    videoMeta.append(source, external);
    videoSection.append(frameWrap, videoMeta);
  }

  const progressBlock = document.createElement('div');
  progressBlock.className = 'course-progress-block';
  const progressLabels = document.createElement('div');
  progressLabels.className = 'course-progress-labels';
  const progressText = document.createElement('strong');
  progressText.textContent = ui.progress;
  const progressCount = document.createElement('span');
  const progressTrack = document.createElement('div');
  progressTrack.className = 'course-progress-track';
  const progressFill = document.createElement('span');
  progressTrack.appendChild(progressFill);
  progressLabels.append(progressText, progressCount);
  progressBlock.append(progressLabels, progressTrack);

  const lessonList = document.createElement('div');
  lessonList.className = 'course-lesson-list';

  const updateProgress = () => {
    progressCount.textContent = `${completed.length}/${curriculum.length} ${ui.completed}`;
    progressFill.style.width = `${completed.length / curriculum.length * 100}%`;
  };

  curriculum.forEach((lesson, index) => {
    const card = document.createElement('article');
    card.className = 'course-lesson';
    const top = document.createElement('div');
    top.className = 'course-lesson-top';
    const number = document.createElement('span');
    number.className = 'course-lesson-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const title = document.createElement('h3');
    title.textContent = lesson[langIndex];
    const status = document.createElement('span');
    status.className = 'course-lesson-status';
    status.textContent = completed.includes(index) ? '✓' : '·';
    if (completed.includes(index)) status.classList.add('is-complete');
    top.append(number, title, status);

    const open = document.createElement('button');
    open.className = 'button button-small button-outline course-lesson-open';
    open.type = 'button';
    open.textContent = completed.includes(index) ? ui.reopen : ui.lesson;
    open.setAttribute('aria-expanded', 'false');

    const body = document.createElement('div');
    body.className = 'course-lesson-body';
    body.hidden = true;
    const description = document.createElement('p');
    description.className = 'course-lesson-description';
    description.textContent = lesson[langIndex + 3];
    body.appendChild(description);

    const exercise = exercises[index];
    let taskPassed = completed.includes(index);
    const mark = document.createElement('button');
    mark.className = 'button button-primary button-small course-lesson-done';
    mark.type = 'button';
    mark.textContent = completed.includes(index) ? ui.done : ui.markDone;
    mark.disabled = !completed.includes(index);

    if (exercise) {
      const task = document.createElement('section');
      task.className = 'course-task';
      const taskHeading = document.createElement('h4');
      taskHeading.textContent = ui.taskTitle;
      const question = document.createElement('p');
      question.className = 'course-task-question';
      question.textContent = exercise.q[langIndex];
      const choices = document.createElement('div');
      choices.className = 'course-task-choices';
      const radioName = `task-${code}-${index}-${Math.random().toString(36).slice(2, 8)}`;
      exercise.options.forEach((option, optionIndex) => {
        const label = document.createElement('label');
        label.className = 'course-task-option';
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = radioName;
        radio.value = String(optionIndex);
        const optionText = document.createElement('span');
        optionText.textContent = option[langIndex];
        label.append(radio, optionText);
        choices.appendChild(label);
      });
      const check = document.createElement('button');
      check.className = 'button button-small button-outline course-task-check';
      check.type = 'button';
      check.textContent = ui.taskCheck;
      const feedback = document.createElement('p');
      feedback.className = 'course-task-feedback';
      feedback.setAttribute('role', 'status');
      feedback.setAttribute('aria-live', 'polite');
      feedback.hidden = true;
      check.addEventListener('click', () => {
        const selected = choices.querySelector('input:checked');
        if (!selected) {
          feedback.hidden = false;
          feedback.className = 'course-task-feedback is-incorrect';
          feedback.textContent = ui.taskChoose;
          return;
        }
        taskPassed = Number(selected.value) === exercise.correct;
        feedback.hidden = false;
        feedback.className = `course-task-feedback ${taskPassed ? 'is-correct' : 'is-incorrect'}`;
        feedback.textContent = `${taskPassed ? ui.taskCorrect : ui.taskIncorrect} ${exercise.explanation[langIndex]}`;
        if (!completed.includes(index)) mark.disabled = !taskPassed;
      });
      task.append(taskHeading, question, choices, check, feedback);
      body.appendChild(task);
    } else {
      const pending = document.createElement('p');
      pending.className = 'course-task-pending';
      pending.textContent = ui.taskPending;
      body.appendChild(pending);
    }

    const doneWrap = document.createElement('div');
    doneWrap.className = 'course-lesson-done-wrap';
    doneWrap.appendChild(mark);
    if (!completed.includes(index)) {
      const hint = document.createElement('span');
      hint.className = 'course-lesson-hint';
      hint.textContent = ui.taskPending;
      doneWrap.appendChild(hint);
    }
    mark.addEventListener('click', () => {
      if (completed.includes(index) || !taskPassed) return;
      completed.push(index);
      completed.sort((a, b) => a - b);
      safeSet(progressKey, JSON.stringify(completed));
      status.textContent = '✓';
      status.classList.add('is-complete');
      open.textContent = ui.reopen;
      mark.textContent = ui.done;
      mark.disabled = true;
      const hint = doneWrap.querySelector('.course-lesson-hint');
      if (hint) hint.remove();
      updateProgress();
      showToast(ui.lessonDoneToast);
    });

    body.appendChild(doneWrap);
    open.addEventListener('click', () => {
      body.hidden = !body.hidden;
      open.setAttribute('aria-expanded', String(!body.hidden));
      open.textContent = body.hidden ? (completed.includes(index) ? ui.reopen : ui.lesson) : ui.close;
    });
    card.append(top, open, body);
    lessonList.appendChild(card);
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  shell.append(header, intro, videoSection, progressBlock, lessonList);
  dialog.appendChild(shell);
  document.body.appendChild(dialog);
  updateProgress();
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}

function getQuizElements() {
  return {
    shell: document.querySelector('[data-quiz]'),
    counter: document.querySelector('[data-quiz-counter]'),
    progress: document.querySelector('[data-quiz-progress]'),
    content: document.querySelector('[data-quiz-content]'),
    question: document.querySelector('[data-quiz-question]'),
    options: document.querySelector('[data-quiz-options]'),
    feedback: document.querySelector('[data-quiz-feedback]'),
    next: document.querySelector('[data-quiz-next]'),
    result: document.querySelector('[data-quiz-result]'),
    resultTitle: document.querySelector('[data-result-title]'),
    resultCopy: document.querySelector('[data-result-copy]'),
    resultScore: document.querySelector('[data-result-score]'),
    restart: document.querySelector('[data-quiz-restart]')
  };
}

function renderQuiz() {
  const el = getQuizElements();
  if (!el.shell) return;
  const questions = quizQuestions[currentLanguage] || quizQuestions.kk;
  const total = questions.length;
  if (quizState.finished) {
    el.content.hidden = true;
    el.result.hidden = false;
    el.resultScore.textContent = `${quizState.score}/${total}`;
    const key = quizState.score >= 4 ? 'Excellent' : quizState.score >= 3 ? 'Good' : 'Practice';
    el.resultTitle.textContent = getText(`result${key}`);
    el.resultCopy.textContent = getText(`result${key}Text`);
    el.progress.style.width = '100%';
    el.counter.textContent = `${total} / ${total}`;
    return;
  }
  el.content.hidden = false;
  el.result.hidden = true;
  const question = questions[quizState.index];
  el.counter.textContent = `${quizState.index + 1} / ${total}`;
  el.progress.style.width = `${((quizState.index + 1) / total) * 100}%`;
  el.question.textContent = question.question;
  el.options.innerHTML = '';
  el.feedback.hidden = !quizState.answered;
  el.feedback.className = 'quiz-feedback';
  el.feedback.textContent = '';
  const letters = ['A', 'B', 'C', 'D'];
  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-option';
    if (quizState.selected === index) button.classList.add('is-selected');
    if (quizState.answered && index === question.correct) button.classList.add('is-correct');
    if (quizState.answered && quizState.selected === index && index !== question.correct) button.classList.add('is-wrong');
    button.disabled = quizState.answered;
    const letter = document.createElement('span');
    letter.className = 'option-letter'; letter.textContent = letters[index];
    const label = document.createElement('span');
    label.className = 'option-text'; label.textContent = option;
    button.append(letter, label);
    button.addEventListener('click', () => {
      if (quizState.answered) return;
      quizState.selected = index;
      renderQuiz();
    });
    el.options.appendChild(button);
  });
  el.next.disabled = quizState.selected === null && !quizState.answered;
  const buttonLabel = el.next.querySelector('[data-i18n]');
  if (buttonLabel) buttonLabel.textContent = quizState.answered ? getText(quizState.index === total - 1 ? 'finishQuiz' : 'nextQuestion') : getText('checkAnswer');
  if (quizState.answered) {
    const isCorrect = quizState.selected === question.correct;
    el.feedback.hidden = false;
    el.feedback.classList.add(isCorrect ? 'feedback-good' : 'feedback-bad');
    const heading = document.createElement('strong');
    heading.textContent = isCorrect ? getText('correctLabel') : getText('incorrectLabel');
    const explanation = document.createElement('span');
    explanation.textContent = question.explanation;
    el.feedback.append(heading, explanation);
  }
}

function setupQuiz() {
  const el = getQuizElements();
  if (!el.shell) return;
  el.next.addEventListener('click', () => {
    const questions = quizQuestions[currentLanguage] || quizQuestions.kk;
    if (!quizState.answered) {
      if (quizState.selected === null) {
        showToast(getText('feedbackChoose'));
        return;
      }
      quizState.answered = true;
      if (quizState.selected === questions[quizState.index].correct) quizState.score++;
      renderQuiz();
      return;
    }
    if (quizState.index >= questions.length - 1) {
      quizState.finished = true;
      renderQuiz();
      return;
    }
    quizState.index++;
    quizState.selected = null;
    quizState.answered = false;
    renderQuiz();
  });
  el.restart.addEventListener('click', () => {
    quizState.index = 0; quizState.selected = null; quizState.answered = false; quizState.score = 0; quizState.finished = false;
    renderQuiz();
  });
  renderQuiz();
}

function setupContactForm() {
  // The extended feedback handler in extra.js stores student comments locally.
}

function init() {
  document.querySelectorAll('[data-year]').forEach((element) => { element.textContent = new Date().getFullYear(); });
  const savedLanguage = safeGet('bilimonline-language', 'kk');
  const savedTheme = safeGet('bilimonline-theme', 'light');
  setTheme(savedTheme);
  applyTranslations(savedLanguage);
  setupNavigation();
  setupReveal();
  setupCourseFilters();
  setupQuiz();
  setupContactForm();

  const languageSelect = document.querySelector('#language-select');
  if (languageSelect) languageSelect.addEventListener('change', () => {
    applyTranslations(languageSelect.value);
    safeSet('bilimonline-language', languageSelect.value);
  });
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => button.addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  }));
}

document.addEventListener('DOMContentLoaded', init);
