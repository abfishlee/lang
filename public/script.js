/* public/script.js */
let grammarData = [];
let visibleMode = 'all';
let levelFilter = 'all';
const LEVEL_META = {
    basic: { label: '기초 BASIC' },
    intermediate: { label: '중급 INTERMEDIATE' },
    advanced: { label: '고급 ADVANCED' }
};
let activeQuiz = [];
let activeMistakeQuiz = [];
let lastMissedQuestions = [];
let routine = null;
let speakingSentences = [];
let speakingIndex = 0;
let spokenSentenceIds = new Set();
const STORAGE_KEY = 'englishTravelLabProgress';
const DAILY_KEY = 'englishTravelLabDailyRoutine';
const MISTAKES_KEY = 'englishTravelLabMistakes';
const SPEAKING_BANK = [
    { source: "문장뼈대", ko: "저는 오늘 오후에 도착합니다.", en: "I arrive this afternoon." },
    { source: "문장뼈대", ko: "저는 아직 결정하지 않았습니다.", en: "I haven't decided yet." },
    { source: "문장뼈대", ko: "제가 먼저 확인해 보겠습니다.", en: "I'll check first." },
    { source: "문장뼈대", ko: "그게 저에게 더 좋을 것 같습니다.", en: "That would work better for me." },
    { source: "문장뼈대", ko: "조금 더 천천히 말씀해 주실 수 있나요?", en: "Could you speak a little more slowly?" },
    { source: "문장뼈대", ko: "제가 제대로 이해했는지 확인하고 싶습니다.", en: "I want to make sure I understand correctly." },
    { source: "문장뼈대", ko: "혹시 다른 선택지가 있나요?", en: "Are there any other options?" },
    { source: "문장뼈대", ko: "그 부분은 저에게 조금 헷갈립니다.", en: "That part is a little confusing to me." },
    { source: "문장뼈대", ko: "저는 영어를 배우는 중이라 천천히 말하고 있습니다.", en: "I'm learning English, so I'm speaking slowly." },
    { source: "문장뼈대", ko: "다시 한 번 말씀드리겠습니다.", en: "Let me say that again." },
    { source: "공항/입국", ko: "관광과 몇 건의 비즈니스 미팅 때문에 왔습니다.", en: "I'm here for tourism and a few business meetings." },
    { source: "공항/입국", ko: "10일 동안 머무를 예정입니다.", en: "I'll stay for ten days." },
    { source: "공항/입국", ko: "제 호텔 주소는 여기 있습니다.", en: "Here is the address of my hotel." },
    { source: "공항/입국", ko: "왕복 항공권을 보여드릴 수 있습니다.", en: "I can show you my round-trip ticket." },
    { source: "공항/입국", ko: "출장 일정표는 제 이메일에 있습니다.", en: "My business itinerary is in my email." },
    { source: "공항/입국", ko: "제 수하물이 아직 나오지 않았습니다.", en: "My baggage hasn't come out yet." },
    { source: "공항/입국", ko: "연결편을 놓칠까 봐 걱정됩니다.", en: "I'm worried I might miss my connecting flight." },
    { source: "공항/입국", ko: "이 줄이 세관 신고 줄인가요?", en: "Is this the line for customs declaration?" },
    { source: "공항/입국", ko: "신고할 물품은 없습니다.", en: "I don't have anything to declare." },
    { source: "공항/입국", ko: "노트북을 가방에서 꺼내야 하나요?", en: "Do I need to take my laptop out of my bag?" },
    { source: "공항/입국", ko: "신발도 벗어야 하나요?", en: "Do I need to take off my shoes too?" },
    { source: "공항/입국", ko: "탑승구가 바뀌었나요?", en: "Has the gate changed?" },
    { source: "호텔", ko: "체크인하고 싶습니다.", en: "I'd like to check in, please." },
    { source: "호텔", ko: "예약은 제 이름으로 되어 있습니다.", en: "The reservation is under my name." },
    { source: "호텔", ko: "조기 체크인이 가능할까요?", en: "Would early check-in be possible?" },
    { source: "호텔", ko: "체크아웃 시간을 한 시간 늦출 수 있을까요?", en: "Could I check out one hour later?" },
    { source: "호텔", ko: "영수증을 이메일로 보내주실 수 있나요?", en: "Could you email me the receipt?" },
    { source: "호텔", ko: "방에 와이파이가 잘 연결되지 않습니다.", en: "The Wi-Fi isn't working well in my room." },
    { source: "호텔", ko: "옆 방이 너무 시끄러워서 잠을 잘 수 없습니다.", en: "The people next door are making too much noise, and I can't sleep." },
    { source: "호텔", ko: "계속되면 다른 방으로 옮길 수 있을까요?", en: "If it continues, could I move to a different room?" },
    { source: "호텔", ko: "수건을 두 장 더 받을 수 있을까요?", en: "Could I get two more towels?" },
    { source: "호텔", ko: "방 청소는 오늘 하지 않으셔도 됩니다.", en: "You don't need to clean my room today." },
    { source: "호텔", ko: "공항까지 택시를 불러주실 수 있나요?", en: "Could you call a taxi to the airport for me?" },
    { source: "호텔", ko: "짐을 몇 시간 맡길 수 있을까요?", en: "Could I leave my luggage here for a few hours?" },
    { source: "식당", ko: "두 명 자리 있나요?", en: "Do you have a table for two?" },
    { source: "식당", ko: "예약 없이 왔습니다.", en: "We don't have a reservation." },
    { source: "식당", ko: "추천 메뉴가 있나요?", en: "Do you have any recommendations?" },
    { source: "식당", ko: "저는 매운 음식을 잘 못 먹습니다.", en: "I can't handle spicy food very well." },
    { source: "식당", ko: "제가 새우 알레르기가 있어서요.", en: "I'm allergic to shrimp." },
    { source: "식당", ko: "소스는 따로 주실 수 있나요?", en: "Could I get the sauce on the side?" },
    { source: "식당", ko: "물은 얼음 없이 부탁드립니다.", en: "Could I get water without ice?" },
    { source: "식당", ko: "이 메뉴는 어떤 재료가 들어가나요?", en: "What ingredients are in this dish?" },
    { source: "식당", ko: "남은 음식을 포장해 주실 수 있나요?", en: "Could you pack the leftovers to go?" },
    { source: "식당", ko: "계산서 부탁드립니다.", en: "Could we get the check, please?" },
    { source: "식당", ko: "따로 계산할 수 있을까요?", en: "Could we split the check?" },
    { source: "식당", ko: "팁이 포함되어 있나요?", en: "Is the tip included?" },
    { source: "교통", ko: "이 입구에서 내려주실 수 있나요?", en: "Could you drop me off at this entrance?" },
    { source: "교통", ko: "거기까지 얼마나 걸릴까요?", en: "How long will it take to get there?" },
    { source: "교통", ko: "교통 상황이 많이 막히나요?", en: "Is traffic heavy right now?" },
    { source: "교통", ko: "이 주소로 가 주세요.", en: "Please take me to this address." },
    { source: "교통", ko: "가장 빠른 경로로 가 주세요.", en: "Please take the fastest route." },
    { source: "교통", ko: "여기서 걸어갈 수 있나요?", en: "Can I walk there from here?" },
    { source: "교통", ko: "어느 플랫폼에서 타야 하나요?", en: "Which platform should I use?" },
    { source: "교통", ko: "이 버스가 시내로 가나요?", en: "Does this bus go downtown?" },
    { source: "교통", ko: "다음 정류장에서 내려야 하나요?", en: "Should I get off at the next stop?" },
    { source: "교통", ko: "제 차량 위치를 찾을 수 없습니다.", en: "I can't find where my ride is." },
    { source: "쇼핑/결제", ko: "이거 더 큰 사이즈 있나요?", en: "Do you have this in a larger size?" },
    { source: "쇼핑/결제", ko: "다른 색상도 있나요?", en: "Do you have this in another color?" },
    { source: "쇼핑/결제", ko: "입어봐도 될까요?", en: "Can I try this on?" },
    { source: "쇼핑/결제", ko: "이 제품은 세금 포함 가격인가요?", en: "Does this price include tax?" },
    { source: "쇼핑/결제", ko: "카드로 결제하겠습니다.", en: "I'll pay by card." },
    { source: "쇼핑/결제", ko: "영수증을 받을 수 있을까요?", en: "Could I get a receipt?" },
    { source: "쇼핑/결제", ko: "교환 말고 전액 환불로 받을 수 있을까요?", en: "Can I get a full refund instead of an exchange?" },
    { source: "쇼핑/결제", ko: "이 제품이 작동하지 않습니다.", en: "This product doesn't work." },
    { source: "쇼핑/결제", ko: "어제 여기서 샀습니다.", en: "I bought it here yesterday." },
    { source: "쇼핑/결제", ko: "환불 정책을 설명해 주실 수 있나요?", en: "Could you explain the refund policy?" },
    { source: "비상/건강", ko: "제 지갑과 여권을 도난당했습니다.", en: "My wallet and passport were stolen." },
    { source: "비상/건강", ko: "경찰 신고서를 작성해야 합니다.", en: "I need to fill out a police report." },
    { source: "비상/건강", ko: "한국 대사관에 연락해야 합니다.", en: "I need to contact the Korean embassy." },
    { source: "비상/건강", ko: "가장 가까운 약국이 어디인가요?", en: "Where is the nearest pharmacy?" },
    { source: "비상/건강", ko: "감기약을 찾고 있습니다.", en: "I'm looking for cold medicine." },
    { source: "비상/건강", ko: "처방전 없이 살 수 있나요?", en: "Can I buy it without a prescription?" },
    { source: "비상/건강", ko: "어지럽고 속이 좋지 않습니다.", en: "I feel dizzy and nauseous." },
    { source: "비상/건강", ko: "보험을 사용할 수 있나요?", en: "Can I use my insurance?" },
    { source: "비상/건강", ko: "응급실로 가야 할 것 같습니다.", en: "I think I need to go to the emergency room." },
    { source: "비상/건강", ko: "도와주셔서 정말 감사합니다.", en: "Thank you so much for your help." },
    { source: "일상/스몰톡", ko: "여기는 처음 와 봅니다.", en: "This is my first time here." },
    { source: "일상/스몰톡", ko: "이 동네 정말 좋네요.", en: "This neighborhood is really nice." },
    { source: "일상/스몰톡", ko: "주말에는 보통 뭐 하세요?", en: "What do you usually do on weekends?" },
    { source: "일상/스몰톡", ko: "저는 아직 시차 적응 중입니다.", en: "I'm still getting over jet lag." },
    { source: "일상/스몰톡", ko: "추천해 주실 만한 곳이 있나요?", en: "Is there any place you would recommend?" },
    { source: "일상/스몰톡", ko: "잠깐 사진을 찍어주실 수 있나요?", en: "Could you take a quick photo of me?" },
    { source: "일상/스몰톡", ko: "제가 여기 앉아도 될까요?", en: "Would it be okay if I sat here?" },
    { source: "일상/스몰톡", ko: "혹시 이 근처를 잘 아세요?", en: "Do you happen to know this area well?" },
    { source: "일상/스몰톡", ko: "방해해서 죄송합니다.", en: "Sorry to bother you." },
    { source: "일상/스몰톡", ko: "말씀 나누어서 즐거웠습니다.", en: "It was nice talking with you." },
    { source: "비즈니스 미팅", ko: "드디어 직접 뵙게 되어 반갑습니다.", en: "It's nice to finally meet you in person." },
    { source: "비즈니스 미팅", ko: "시간 내서 만나주셔서 감사합니다.", en: "Thank you for taking the time to meet with me." },
    { source: "비즈니스 미팅", ko: "오늘은 세 가지를 간단히 이야기하고 싶습니다.", en: "I'd like to briefly cover three things today." },
    { source: "비즈니스 미팅", ko: "저희 제품을 간단히 소개드리고 싶습니다.", en: "I'd like to briefly introduce our product." },
    { source: "비즈니스 미팅", ko: "이 부분이 가장 중요한 장점입니다.", en: "This is the key benefit." },
    { source: "비즈니스 미팅", ko: "간단한 예시로 설명드리겠습니다.", en: "Let me explain with a quick example." },
    { source: "비즈니스 미팅", ko: "제가 이해한 바로는 일정이 조금 빠듯합니다.", en: "My understanding is that the timeline is a bit tight." },
    { source: "비즈니스 미팅", ko: "그 부분은 내부적으로 확인이 필요합니다.", en: "I'll need to check that internally." },
    { source: "비즈니스 미팅", ko: "확인 후 다시 말씀드리겠습니다.", en: "Let me check and get back to you." },
    { source: "비즈니스 미팅", ko: "질문이 있으시면 알려주세요.", en: "Please let me know if you have any questions." },
    { source: "비즈니스 미팅", ko: "혹시 우선순위를 알려주실 수 있나요?", en: "Could you share your priorities?" },
    { source: "비즈니스 미팅", ko: "그 제안은 현실적으로 가능해 보입니다.", en: "That proposal seems realistic." },
    { source: "비즈니스 미팅", ko: "그 부분은 조금 더 논의해야 할 것 같습니다.", en: "I think we need to discuss that a bit more." },
    { source: "비즈니스 미팅", ko: "다음 단계는 무엇이면 좋을까요?", en: "What would be the best next step?" },
    { source: "비즈니스 이메일", ko: "오늘 미팅 감사드립니다.", en: "Thank you for the meeting today." },
    { source: "비즈니스 이메일", ko: "논의한 내용을 간단히 정리드립니다.", en: "Here is a brief summary of what we discussed." },
    { source: "비즈니스 이메일", ko: "첨부 파일을 확인해 주세요.", en: "Please see the attached file." },
    { source: "비즈니스 이메일", ko: "가능하실 때 의견 부탁드립니다.", en: "Please share your feedback when you have a chance." },
    { source: "비즈니스 이메일", ko: "일정을 다시 잡을 수 있을까요?", en: "Could we reschedule?" },
    { source: "비즈니스 이메일", ko: "다음 주 화요일 오전이 괜찮으신가요?", en: "Would next Tuesday morning work for you?" }
];
const QUIZ_STAGES = [
    { label: '기초 확인', shortLabel: '기초', guide: '문법 형태를 정확히 고르는 단계입니다.' },
    { label: '상황 적용', shortLabel: '상황', guide: '여행/업무 상황에서 자연스러운 표현을 고르는 단계입니다.' },
    { label: '실전 판단', shortLabel: '실전', guide: '뉘앙스와 실제 사용 맥락까지 판단하는 단계입니다.' }
];

if (new URLSearchParams(window.location.search).get('resetProgress') === '1') {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(DAILY_KEY);
    localStorage.removeItem(MISTAKES_KEY);
    window.history.replaceState({}, document.title, window.location.pathname);
}

const topicList = document.getElementById('topic-list');
const topicTitle = document.getElementById('topic-title');
const topHeaderP = document.querySelector('.top-header p');
const completedCount = document.getElementById('completed-count');
const totalCount = document.getElementById('total-count');
const progressBar = document.getElementById('progress-bar');
const dashboardCompleted = document.getElementById('dashboard-completed');
const dashboardAverage = document.getElementById('dashboard-average');
const dashboardReview = document.getElementById('dashboard-review');
const dashboardMistakes = document.getElementById('dashboard-mistakes');
const learningReportSummary = document.getElementById('learning-report-summary');
const learningReportContent = document.getElementById('learning-report-content');
const showAllBtn = document.getElementById('show-all');
const showReviewBtn = document.getElementById('show-review');
const resetProgressBtn = document.getElementById('reset-progress');
const dailySubtitle = document.getElementById('daily-subtitle');
const refreshRoutineBtn = document.getElementById('refresh-routine');
const routineNewTitle = document.getElementById('routine-new-title');
const routineNewStatus = document.getElementById('routine-new-status');
const routineReviewTitle = document.getElementById('routine-review-title');
const routineReviewStatus = document.getElementById('routine-review-status');
const routineSpeakingStatus = document.getElementById('routine-speaking-status');
const startNewLessonBtn = document.getElementById('start-new-lesson');
const startReviewLessonBtn = document.getElementById('start-review-lesson');
const startSpeakingBtn = document.getElementById('start-speaking');
const mistakesSummary = document.getElementById('mistakes-summary');
const mistakesList = document.getElementById('mistakes-list');
const startMistakeQuizBtn = document.getElementById('start-mistake-quiz');
const reviewMistakesBtn = document.getElementById('review-mistakes');
const clearMistakesBtn = document.getElementById('clear-mistakes');
const mistakeQuizSection = document.getElementById('mistake-quiz-section');
const mistakeQuizSummary = document.getElementById('mistake-quiz-summary');
const mistakeQuizContent = document.getElementById('mistake-quiz-content');
const submitMistakeQuizBtn = document.getElementById('submit-mistake-quiz');
const closeMistakeQuizBtn = document.getElementById('close-mistake-quiz');
const mistakeQuizResults = document.getElementById('mistake-quiz-results');
const speakingSection = document.getElementById('speaking-section');
const speakingProgress = document.getElementById('speaking-progress');
const speakingSource = document.getElementById('speaking-source');
const speakingKo = document.getElementById('speaking-ko');
const speakingEn = document.getElementById('speaking-en');
const finishSpeakingBtn = document.getElementById('finish-speaking');
const prevSentenceBtn = document.getElementById('prev-sentence');
const toggleAnswerBtn = document.getElementById('toggle-answer');
const markSpokenBtn = document.getElementById('mark-spoken');
const nextSentenceBtn = document.getElementById('next-sentence');
const explanationSection = document.getElementById('explanation-section');
const explanationContent = document.getElementById('explanation-content');
const quizSection = document.getElementById('quiz-section');
const quizContent = document.getElementById('quiz-content');
const submitQuizBtn = document.getElementById('submit-quiz');
const retryMissedBtn = document.getElementById('retry-missed');
const quizResults = document.getElementById('quiz-results');

let currentTopicIndex = -1;

function isTtsSupported() {
    return Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);
}

function getEnglishVoice() {
    if (!isTtsSupported()) return null;
    const voices = window.speechSynthesis.getVoices();
    return voices.find(voice => voice.lang === 'en-US')
        || voices.find(voice => voice.lang?.startsWith('en-'))
        || null;
}

function cleanSpeechText(text) {
    return text
        .replace(/\s+/g, ' ')
        .replace(/[“”]/g, '"')
        .replace(/[‘’]/g, "'")
        .trim();
}

function speakEnglish(text) {
    if (!isTtsSupported()) {
        window.alert('이 브라우저에서는 음성 재생을 지원하지 않습니다. Chrome 또는 Edge에서 다시 시도해 주세요.');
        return;
    }

    const speechText = cleanSpeechText(text);
    if (!speechText) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = 'en-US';
    utterance.rate = 0.88;
    utterance.pitch = 1;

    const voice = getEnglishVoice();
    if (voice) utterance.voice = voice;

    window.speechSynthesis.speak(utterance);
}

function isEnglishExample(text) {
    return /[A-Za-z]/.test(text) && !/[가-힣]/.test(text) && cleanSpeechText(text).length >= 3;
}

function setTtsButtonAvailability(button) {
    const supported = isTtsSupported();
    button.disabled = !supported;
    button.title = supported
        ? '영어 문장 듣기'
        : '이 브라우저에서는 TTS를 지원하지 않습니다.';
    button.setAttribute('aria-label', button.title);
}

function enhanceEnglishExamplesWithTts(container) {
    if (!container) return;

    container.querySelectorAll('.example-box strong').forEach((strong) => {
        const text = cleanSpeechText(strong.textContent);
        if (!isEnglishExample(text)) return;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'tts-inline-btn';
        button.textContent = '듣기';
        setTtsButtonAvailability(button);
        button.addEventListener('click', () => speakEnglish(text));

        strong.insertAdjacentElement('afterend', button);
    });
}

async function init() {
    try {
        const response = await fetch('/api/lessons');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        grammarData = await response.json();
        
        // Sort data by title to ensure the 14 modules are in order
        grammarData.sort((a, b) => {
            const numA = parseInt(a.title.match(/^\d+/)?.[0] || 0);
            const numB = parseInt(b.title.match(/^\d+/)?.[0] || 0);
            return numA - numB;
        });
        
        renderSidebar();
        updateDashboard();
        buildDailyRoutine(false);
        renderMistakesNotebook();
        
        // Select the first topic by default
        if(grammarData.length > 0) {
            selectTopic(0);
        } else {
            explanationContent.innerHTML = "<p>No lessons available.</p>";
            explanationSection.classList.remove('hidden');
        }
    } catch (error) {
        console.error("Failed to load grammar data:", error);
        explanationContent.innerHTML = "<p>Failed to load lesson data from the server.</p>";
        explanationSection.classList.remove('hidden');
    }
}

function getProgress() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (error) {
        return {};
    }
}

function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function getMistakes() {
    try {
        return JSON.parse(localStorage.getItem(MISTAKES_KEY)) || {};
    } catch (error) {
        return {};
    }
}

function saveMistakes(mistakes) {
    localStorage.setItem(MISTAKES_KEY, JSON.stringify(mistakes));
}

function getTodayKey() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function getDayOfYear(date = new Date()) {
    const start = new Date(date.getFullYear(), 0, 0);
    const offset = (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60000;
    return Math.floor((date - start + offset) / 86400000);
}

function getLessonProgress(lessonId) {
    return getProgress()[lessonId] || { bestScore: 0, attempts: 0, completed: false, missed: 0 };
}

function updateDashboard() {
    const progress = getProgress();
    const total = grammarData.length;
    const records = grammarData.map(lesson => progress[lesson.id]).filter(Boolean);
    const completed = records.filter(record => record.completed).length;
    const scoreSum = records.reduce((sum, record) => sum + (record.bestScore || 0), 0);
    const average = records.length ? Math.round(scoreSum / records.length) : 0;
    const reviewNeeded = grammarData.filter(lesson => {
        const record = progress[lesson.id];
        return !record || !record.completed || (record.missed || 0) > 0;
    }).length;
    const mistakes = Object.values(getMistakes());
    const unresolvedMistakes = mistakes.filter(item => !item.lastCorrectAt || item.lastMissedAt > item.lastCorrectAt).length;

    completedCount.textContent = completed;
    totalCount.textContent = total;
    dashboardCompleted.textContent = completed;
    dashboardAverage.textContent = `${average}%`;
    dashboardReview.textContent = reviewNeeded;
    dashboardMistakes.textContent = unresolvedMistakes;
    progressBar.style.width = total ? `${Math.round((completed / total) * 100)}%` : '0%';
    renderLearningReport(progress, unresolvedMistakes);
}

function getLessonNumber(title) {
    return parseInt(title.match(/^\d+/)?.[0] || 0, 10);
}

function getWeakLessons(progress) {
    return grammarData
        .map(lesson => {
            const record = progress[lesson.id];
            return {
                lesson,
                record,
                priority: !record ? 999 : (record.bestScore || 0) - ((record.missed || 0) * 12)
            };
        })
        .filter(item => !item.record || !item.record.completed || (item.record.missed || 0) > 0)
        .sort((a, b) => {
            if (!a.record && b.record) return -1;
            if (a.record && !b.record) return 1;
            if (a.priority !== b.priority) return a.priority - b.priority;
            return getLessonNumber(a.lesson.title) - getLessonNumber(b.lesson.title);
        })
        .slice(0, 3);
}

function getWeakStage(progress) {
    const totals = QUIZ_STAGES.map(stage => ({
        label: stage.shortLabel,
        guide: stage.guide,
        correct: 0,
        total: 0
    }));

    Object.values(progress).forEach(record => {
        (record.stageStats || []).forEach((stage, index) => {
            if (!totals[index]) return;
            totals[index].correct += stage.correct || 0;
            totals[index].total += stage.total || 0;
        });
    });

    return totals
        .filter(stage => stage.total > 0)
        .map(stage => ({
            ...stage,
            percent: Math.round((stage.correct / stage.total) * 100)
        }))
        .sort((a, b) => a.percent - b.percent)[0] || null;
}

function renderLearningReport(progress = getProgress(), unresolvedMistakes = getUnresolvedMistakes().length) {
    if (!learningReportSummary || !learningReportContent) return;

    const attempted = grammarData.filter(lesson => progress[lesson.id]?.attempts).length;
    const weakLessons = getWeakLessons(progress);
    const weakStage = getWeakStage(progress);
    const nextLesson = weakLessons[0]?.lesson || grammarData.find(lesson => !progress[lesson.id]?.completed) || grammarData[0];

    learningReportSummary.textContent = attempted
        ? `${attempted}/${grammarData.length}과목 시도 · 미해결 오답 ${unresolvedMistakes}개 · 다음 추천: ${nextLesson?.title || '없음'}`
        : '퀴즈를 풀면 약한 과목과 단계가 자동으로 정리됩니다.';

    learningReportContent.innerHTML = '';

    const stageCard = document.createElement('article');
    stageCard.className = 'report-card';
    stageCard.innerHTML = weakStage
        ? `<span>약한 단계</span><strong>${weakStage.label} ${weakStage.percent}%</strong><p>${weakStage.guide}</p>`
        : '<span>약한 단계</span><strong>아직 분석 전</strong><p>퀴즈를 한 번 채점하면 기초/상황/실전 중 약한 단계가 표시됩니다.</p>';

    const lessonCard = document.createElement('article');
    lessonCard.className = 'report-card';
    const lessonList = weakLessons.length
        ? weakLessons.map(item => {
            const record = item.record;
            const status = record
                ? `최고 ${record.bestScore || 0}% · 오답 ${record.missed || 0}개`
                : '아직 학습 전';
            return `<li>${item.lesson.title}<small>${status}</small></li>`;
        }).join('')
        : '<li>현재 뚜렷한 약점 과목이 없습니다.<small>새 과목으로 진도를 이어가세요.</small></li>';
    lessonCard.innerHTML = `<span>우선 복습</span><ul class="report-list">${lessonList}</ul>`;

    const actionCard = document.createElement('article');
    actionCard.className = 'report-card';
    actionCard.innerHTML = nextLesson
        ? `<span>오늘의 판단</span><strong>${nextLesson.title}</strong><p>${attempted ? '이 과목을 먼저 다시 풀고, 틀린 문장은 소리 내서 3번 말해보세요.' : '첫 퀴즈를 풀면 리포트가 더 정확해집니다.'}</p>`
        : '<span>오늘의 판단</span><strong>과목 없음</strong><p>학습 데이터를 불러오지 못했습니다.</p>';

    learningReportContent.append(stageCard, lessonCard, actionCard);
}

function getStoredDailyRoutine() {
    try {
        return JSON.parse(localStorage.getItem(DAILY_KEY));
    } catch (error) {
        return null;
    }
}

function saveDailyRoutine(nextRoutine) {
    localStorage.setItem(DAILY_KEY, JSON.stringify(nextRoutine));
}

function findLessonIndexById(lessonId) {
    return grammarData.findIndex(lesson => lesson.id === lessonId);
}

function pickNewLessonId(progress) {
    const fresh = grammarData.find(lesson => !progress[lesson.id]?.completed);
    return fresh?.id || grammarData[0]?.id;
}

function pickReviewLessonId(progress, newLessonId) {
    const review = grammarData.find(lesson => {
        const record = progress[lesson.id];
        return lesson.id !== newLessonId && record && (!record.completed || record.missed > 0);
    });
    if (review) return review.id;

    const unstarted = grammarData.find(lesson => lesson.id !== newLessonId && !progress[lesson.id]);
    if (unstarted) return unstarted.id;

    return grammarData.find(lesson => lesson.id !== newLessonId)?.id || newLessonId;
}

function buildDailyRoutine(forceNew) {
    const today = getTodayKey();
    const stored = getStoredDailyRoutine();
    const progress = getProgress();

    if (!forceNew && stored?.date === today && findLessonIndexById(stored.newLessonId) >= 0) {
        routine = stored;
    } else {
        const newLessonId = pickNewLessonId(progress);
        routine = {
            date: today,
            newLessonId,
            reviewLessonId: pickReviewLessonId(progress, newLessonId),
            speakingDone: false,
            spokenIds: []
        };
        saveDailyRoutine(routine);
    }

    spokenSentenceIds = new Set(routine.spokenIds || []);
    speakingSentences = buildSpeakingSentences();
    renderDailyRoutine();
}

function lessonStatusText(lessonId) {
    const record = getLessonProgress(lessonId);
    if (!record.attempts) return '처음 공부할 과목입니다.';
    if (record.completed && record.missed === 0) return `완료됨 · 최고 ${record.bestScore}%`;
    if (record.missed > 0) return `틀린 문제 ${record.missed}개를 다시 잡아야 합니다.`;
    return `최고 ${record.bestScore}% · 80% 이상이면 완료입니다.`;
}

function renderDailyRoutine() {
    if (!routine) return;
    const newLesson = grammarData[findLessonIndexById(routine.newLessonId)];
    const reviewLesson = grammarData[findLessonIndexById(routine.reviewLessonId)];
    const spokenCount = Math.min(spokenSentenceIds.size, speakingSentences.length);

    dailySubtitle.textContent = `${routine.date} 루틴 · 신규 1과목, 복습 1과목, 말하기 ${speakingSentences.length}문장 (${SPEAKING_BANK.length}문장 은행)`;
    routineNewTitle.textContent = newLesson?.title || '추천 과목 없음';
    routineNewStatus.textContent = newLesson ? lessonStatusText(newLesson.id) : '과목 데이터를 확인해 주세요.';
    routineReviewTitle.textContent = reviewLesson?.title || '복습 과목 없음';
    routineReviewStatus.textContent = reviewLesson ? lessonStatusText(reviewLesson.id) : '복습할 과목이 아직 없습니다.';
    routineSpeakingStatus.textContent = routine.speakingDone
        ? '오늘 말하기 훈련 완료'
        : `${spokenCount}/${speakingSentences.length}문장 말하기 완료`;
}

function stripHtml(html) {
    const container = document.createElement('div');
    container.innerHTML = html;
    return container.textContent.replace(/\s+/g, ' ').trim();
}

function buildSpeakingSentences() {
    const count = Math.min(10, SPEAKING_BANK.length);
    const start = SPEAKING_BANK.length ? (getDayOfYear() * count) % SPEAKING_BANK.length : 0;

    return Array.from({ length: count }, (_, offset) => {
        const bankIndex = (start + offset) % SPEAKING_BANK.length;
        return {
            ...SPEAKING_BANK[bankIndex],
            id: `speaking-${bankIndex}`
        };
    });
}

function showSpeakingTraining() {
    if (!speakingSentences.length) {
        speakingSection.classList.add('hidden');
        return;
    }
    speakingIndex = 0;
    speakingSection.classList.remove('hidden');
    renderSpeakingSentence();
    speakingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderSpeakingSentence() {
    const sentence = speakingSentences[speakingIndex];
    if (!sentence) return;
    const isSpoken = spokenSentenceIds.has(sentence.id);
    speakingProgress.textContent = `문장 ${speakingIndex + 1}/${speakingSentences.length} · 완료 ${spokenSentenceIds.size}/${speakingSentences.length}`;
    speakingSource.textContent = sentence.source;
    speakingKo.textContent = sentence.ko;
    speakingEn.textContent = sentence.en;
    speakingEn.classList.add('hidden');
    toggleAnswerBtn.textContent = '영어 보기';
    markSpokenBtn.textContent = isSpoken ? '말했음 ✓' : '말했음';
    prevSentenceBtn.disabled = speakingIndex === 0;
    nextSentenceBtn.disabled = speakingIndex === speakingSentences.length - 1;
}

function persistSpeakingProgress() {
    if (!routine) return;
    routine.spokenIds = [...spokenSentenceIds];
    routine.speakingDone = speakingSentences.length > 0 && spokenSentenceIds.size >= speakingSentences.length;
    saveDailyRoutine(routine);
    renderDailyRoutine();
}

function renderSidebar() {
    topicList.innerHTML = ''; // clear existing
    const levels = ['basic', 'intermediate', 'advanced'];
    levels.forEach((level) => {
        if (levelFilter !== 'all' && levelFilter !== level) return;

        const levelAll = [];
        grammarData.forEach((topic, index) => {
            if ((topic.level || 'basic') !== level) return;
            levelAll.push({ topic, index, progress: getLessonProgress(topic.id) });
        });
        if (!levelAll.length) return;

        const visible = levelAll.filter(({ progress }) =>
            visibleMode === 'all' || !progress.completed || progress.missed > 0);
        if (!visible.length) return;

        const done = levelAll.filter(({ progress }) => progress.completed).length;
        const header = document.createElement('li');
        header.className = 'level-header';
        header.textContent = `${LEVEL_META[level].label} · ${done}/${levelAll.length} 완료`;
        topicList.appendChild(header);

        visible.forEach(({ topic, index, progress }) => {
            const li = document.createElement('li');
            const title = document.createElement('span');
            title.textContent = topic.title;
            const badge = document.createElement('small');
            badge.textContent = progress.completed ? `${progress.bestScore}%` : '학습 전';
            badge.className = progress.completed ? 'done-badge' : 'todo-badge';
            li.append(title, badge);
            if (index === currentTopicIndex) {
                li.classList.add('active');
            }
            li.addEventListener('click', () => selectTopic(index));
            topicList.appendChild(li);
        });
    });

    if (!topicList.children.length) {
        const li = document.createElement('li');
        li.className = 'empty-state';
        li.textContent = '복습할 과목이 없습니다.';
        topicList.appendChild(li);
    }
}

function selectTopic(index) {
    currentTopicIndex = index;
    const topic = grammarData[index];
    
    // Update sidebar active state
    const items = topicList.querySelectorAll('li');
    items.forEach(item => item.classList.remove('active'));
    [...items].find(item => item.textContent.includes(topic.title))?.classList.add('active');

    // Update Header
    topicTitle.textContent = topic.title;
    const progress = getLessonProgress(topic.id);
    topHeaderP.textContent = progress.attempts
        ? `최고 점수 ${progress.bestScore}% · 시도 ${progress.attempts}회 · 틀린 문제 ${progress.missed}개`
        : "개념을 읽고 바로 말할 수 있는 문장으로 확인해 봅시다.";

    // Show sections
    explanationSection.classList.remove('hidden');
    quizSection.classList.remove('hidden');
    submitQuizBtn.classList.remove('hidden');
    retryMissedBtn.classList.add('hidden');
    quizResults.innerHTML = ''; // Clear previous results
    quizResults.style.background = 'transparent';

    // Inject content
    explanationContent.innerHTML = topic.explanation;
    renderQuiz(topic.quiz);
    
    // Scroll to top of content
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderQuiz(quizArray) {
    activeQuiz = quizArray;
    lastMissedQuestions = [];
    renderQuizItems(quizArray, quizContent, 'question', true);
}

function getQuizStage(qIndex, totalQuestions) {
    const ratio = totalQuestions ? qIndex / totalQuestions : 0;
    if (ratio < 0.34) return { ...QUIZ_STAGES[0], index: 0 };
    if (ratio < 0.7) return { ...QUIZ_STAGES[1], index: 1 };
    return { ...QUIZ_STAGES[2], index: 2 };
}

function summarizeQuizStages(answeredQuestions, totalQuestions) {
    const stats = QUIZ_STAGES.map(stage => ({
        label: stage.shortLabel,
        correct: 0,
        total: 0
    }));

    answeredQuestions.forEach(({ qIndex, isCorrect }) => {
        const stage = getQuizStage(qIndex, totalQuestions);
        stats[stage.index].total++;
        if (isCorrect) stats[stage.index].correct++;
    });

    return stats.filter(stage => stage.total > 0);
}

function buildStageStatsForProgress(answeredQuestions, totalQuestions) {
    return summarizeQuizStages(answeredQuestions, totalQuestions).map(stage => ({
        label: stage.label,
        correct: stage.correct,
        total: stage.total
    }));
}

function buildStageSummaryMarkup(answeredQuestions, totalQuestions) {
    return summarizeQuizStages(answeredQuestions, totalQuestions).map(stage => {
        const percent = Math.round((stage.correct / stage.total) * 100);
        const tone = percent >= 80 ? 'strong' : percent >= 50 ? 'medium' : 'weak';
        return `<span class="stage-result ${tone}">${stage.label} ${stage.correct}/${stage.total}</span>`;
    }).join('');
}

function renderQuizItems(quizArray, container, namePrefix, showStages = false) {
    container.innerHTML = '';
    quizArray.forEach((q, qIndex) => {
        const quizItem = document.createElement('div');
        quizItem.className = 'quiz-item';

        if (showStages) {
            const stage = getQuizStage(qIndex, quizArray.length);
            const meta = document.createElement('div');
            meta.className = `quiz-stage stage-${stage.index}`;
            meta.innerHTML = `<span>${stage.label}</span><small>${stage.guide}</small>`;
            quizItem.appendChild(meta);
        }
        
        const question = document.createElement('div');
        question.className = 'quiz-question';
        // Handle line breaks in question text
        question.innerHTML = q.question.replace(/\n/g, '<br>');
        quizItem.appendChild(question);

        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'quiz-options';
        
        q.options.forEach((opt, optIndex) => {
            const label = document.createElement('label');
            label.className = 'quiz-option';
            
            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `${namePrefix}-${qIndex}`;
            radio.value = optIndex;
            
            label.appendChild(radio);
            label.appendChild(document.createTextNode(" " + opt));
            optionsDiv.appendChild(label);
        });
        
        quizItem.appendChild(optionsDiv);
        container.appendChild(quizItem);
    });
}

function makeMistakeId(lessonId, question) {
    return `${lessonId}:${question.replace(/\s+/g, ' ').slice(0, 80)}`;
}

function updateMistakesAfterQuiz(topic, answeredQuestions) {
    const mistakes = getMistakes();
    const now = new Date().toISOString();

    answeredQuestions.forEach(({ question, selectedIndex, isCorrect }) => {
        const id = makeMistakeId(topic.id, question.question);
        if (isCorrect) {
            if (mistakes[id]) {
                mistakes[id].lastCorrectAt = now;
            }
            return;
        }

        const previous = mistakes[id] || { timesMissed: 0 };
        mistakes[id] = {
            id,
            lessonId: topic.id,
            lessonTitle: topic.title,
            question: question.question,
            options: question.options,
            answer: question.answer,
            selectedIndex,
            explanation: question.explanation,
            timesMissed: (previous.timesMissed || 0) + 1,
            firstMissedAt: previous.firstMissedAt || now,
            lastMissedAt: now,
            lastCorrectAt: previous.lastCorrectAt || null
        };
    });

    saveMistakes(mistakes);
}

function updateMistakesFromReview(answeredQuestions) {
    const mistakes = getMistakes();
    const now = new Date().toISOString();

    answeredQuestions.forEach(({ question, selectedIndex, isCorrect }) => {
        const existing = mistakes[question.mistakeId];
        if (!existing) return;

        if (isCorrect) {
            existing.lastCorrectAt = now;
        } else {
            existing.selectedIndex = selectedIndex;
            existing.timesMissed = (existing.timesMissed || 0) + 1;
            existing.lastMissedAt = now;
            existing.lastCorrectAt = existing.lastCorrectAt || null;
        }
    });

    saveMistakes(mistakes);
}

function getSortedMistakes() {
    return Object.values(getMistakes()).sort((a, b) => {
        const aOpen = !a.lastCorrectAt || a.lastMissedAt > a.lastCorrectAt;
        const bOpen = !b.lastCorrectAt || b.lastMissedAt > b.lastCorrectAt;
        if (aOpen !== bOpen) return aOpen ? -1 : 1;
        if ((b.timesMissed || 0) !== (a.timesMissed || 0)) return (b.timesMissed || 0) - (a.timesMissed || 0);
        return (b.lastMissedAt || '').localeCompare(a.lastMissedAt || '');
    });
}

function renderMistakesNotebook() {
    const mistakes = getSortedMistakes();
    const unresolved = mistakes.filter(item => !item.lastCorrectAt || item.lastMissedAt > item.lastCorrectAt);

    mistakesSummary.textContent = mistakes.length
        ? `총 ${mistakes.length}문제 · 아직 다시 봐야 할 문제 ${unresolved.length}개`
        : '채점 후 틀린 문제가 자동으로 쌓입니다.';
    mistakesList.innerHTML = '';

    if (!mistakes.length) {
        const empty = document.createElement('div');
        empty.className = 'mistake-empty';
        empty.textContent = '아직 쌓인 오답이 없습니다. 퀴즈를 풀면 여기에 자동 저장됩니다.';
        mistakesList.appendChild(empty);
        return;
    }

    mistakes.slice(0, 12).forEach((item) => {
        const card = document.createElement('article');
        const resolved = item.lastCorrectAt && item.lastCorrectAt >= item.lastMissedAt;
        card.className = `mistake-card ${resolved ? 'resolved' : ''}`;

        const meta = document.createElement('div');
        meta.className = 'mistake-meta';
        meta.innerHTML = `<span>${resolved ? '해결됨' : '복습 필요'}</span><span>${item.timesMissed}회 틀림</span>`;

        const title = document.createElement('strong');
        title.textContent = item.lessonTitle;

        const question = document.createElement('p');
        question.className = 'mistake-question';
        question.textContent = item.question.replace(/\n/g, ' ');

        const answer = document.createElement('p');
        answer.className = 'mistake-answer';
        answer.textContent = `내 답: ${item.options[item.selectedIndex] || '기록 없음'} · 정답: ${item.options[item.answer]}`;

        const explanation = document.createElement('p');
        explanation.className = 'mistake-explanation';
        explanation.textContent = item.explanation;

        const jump = document.createElement('button');
        jump.type = 'button';
        jump.className = 'chip';
        jump.textContent = '과목 열기';
        jump.addEventListener('click', () => {
            const index = findLessonIndexById(item.lessonId);
            if (index >= 0) selectTopic(index);
        });

        card.append(meta, title, question, answer, explanation, jump);
        mistakesList.appendChild(card);
    });
}

function getUnresolvedMistakes() {
    return getSortedMistakes().filter(item => !item.lastCorrectAt || item.lastMissedAt > item.lastCorrectAt);
}

function buildMistakeQuizItems() {
    return getUnresolvedMistakes().slice(0, 10).map(item => ({
        question: item.question,
        options: item.options,
        answer: item.answer,
        explanation: item.explanation,
        mistakeId: item.id,
        lessonId: item.lessonId,
        lessonTitle: item.lessonTitle
    }));
}

function startMistakeQuiz() {
    activeMistakeQuiz = buildMistakeQuizItems();
    mistakeQuizResults.innerHTML = '';
    mistakeQuizResults.style.background = 'transparent';

    if (!activeMistakeQuiz.length) {
        mistakeQuizSection.classList.remove('hidden');
        mistakeQuizSummary.textContent = '지금은 다시 풀 미해결 오답이 없습니다.';
        mistakeQuizContent.innerHTML = '<div class="mistake-empty">미해결 오답이 없습니다. 새 퀴즈를 풀거나 이미 해결한 오답을 확인해 보세요.</div>';
        submitMistakeQuizBtn.classList.add('hidden');
        mistakeQuizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
    }

    mistakeQuizSection.classList.remove('hidden');
    submitMistakeQuizBtn.classList.remove('hidden');
    mistakeQuizSummary.textContent = `${activeMistakeQuiz.length}문제를 다시 풉니다. 맞히면 오답노트에서 해결됨으로 바뀝니다.`;
    renderQuizItems(activeMistakeQuiz, mistakeQuizContent, 'mistake-question', false);
    mistakeQuizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function submitMistakeQuiz() {
    if (!activeMistakeQuiz.length) return;

    let score = 0;
    let allAnswered = true;
    const answeredQuestions = [];

    activeMistakeQuiz.forEach((q, qIndex) => {
        const selected = document.querySelector(`input[name="mistake-question-${qIndex}"]:checked`);
        const itemDiv = mistakeQuizContent.children[qIndex];
        const existingFeedback = itemDiv.querySelector('.feedback');
        if (existingFeedback) existingFeedback.remove();

        const feedback = document.createElement('div');
        feedback.className = 'feedback';
        feedback.style.marginTop = '15px';
        feedback.style.fontSize = '1.05rem';
        feedback.style.fontWeight = '500';
        feedback.style.lineHeight = '1.5';

        if (!selected) {
            feedback.innerHTML = "<span class='warning-text'>답을 선택해 주세요.</span>";
            allAnswered = false;
            itemDiv.appendChild(feedback);
            return;
        }

        const selectedIndex = parseInt(selected.value);
        const isCorrect = selectedIndex === q.answer;
        answeredQuestions.push({ question: q, selectedIndex, isCorrect });

        if (isCorrect) {
            score++;
            feedback.innerHTML = `<span class="correct-text">해결했습니다.</span><br><br><strong>해설:</strong> ${q.explanation}`;
            itemDiv.style.borderColor = "var(--correct-color)";
        } else {
            feedback.innerHTML = `<span class="incorrect-text">아직 헷갈립니다. 정답: ${q.options[q.answer]}</span><br><br><strong>해설:</strong> ${q.explanation}`;
            itemDiv.style.borderColor = "var(--incorrect-color)";
        }
        itemDiv.appendChild(feedback);
    });

    if (!allAnswered) {
        mistakeQuizResults.innerHTML = '';
        return;
    }

    updateMistakesFromReview(answeredQuestions);
    const percentage = Math.round((score / activeMistakeQuiz.length) * 100);
    mistakeQuizResults.innerHTML = `<p>${activeMistakeQuiz.length}문제 중 ${score}문제 해결 (${percentage}%).</p>`;
    mistakeQuizResults.style.background = percentage === 100 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)';
    mistakeQuizResults.style.color = percentage === 100 ? 'var(--correct-color)' : 'var(--incorrect-color)';

    updateDashboard();
    renderMistakesNotebook();
}

submitQuizBtn.addEventListener('click', () => {
    if (currentTopicIndex === -1) return;
    
    const topic = grammarData[currentTopicIndex];
    let score = 0;
    let allAnswered = true;
    const missedQuestions = [];
    const answeredQuestions = [];
    
    activeQuiz.forEach((q, qIndex) => {
        const selected = document.querySelector(`input[name="question-${qIndex}"]:checked`);
        const itemDiv = quizContent.children[qIndex];
        
        // Remove previous feedback
        const existingFeedback = itemDiv.querySelector('.feedback');
        if (existingFeedback) existingFeedback.remove();

        const feedback = document.createElement('div');
        feedback.className = 'feedback';
        feedback.style.marginTop = '15px';
        feedback.style.fontSize = '1.05rem';
        feedback.style.fontWeight = '500';
        feedback.style.lineHeight = '1.5';

        if (selected) {
            const selectedIndex = parseInt(selected.value);
            const isCorrect = selectedIndex === q.answer;
            answeredQuestions.push({ question: q, selectedIndex, isCorrect, qIndex });

            if (isCorrect) {
                score++;
                feedback.innerHTML = `<span class="correct-text">정답입니다.</span><br><br><strong>해설:</strong> ${q.explanation}`;
                itemDiv.style.borderColor = "var(--correct-color)";
            } else {
                missedQuestions.push(q);
                feedback.innerHTML = `<span class="incorrect-text">오답입니다. 정답: ${q.options[q.answer]}</span><br><br><strong>해설:</strong> ${q.explanation}`;
                itemDiv.style.borderColor = "var(--incorrect-color)";
            }
        } else {
            feedback.innerHTML = "<span class='warning-text'>답을 선택해 주세요.</span>";
            allAnswered = false;
        }
        itemDiv.appendChild(feedback);
    });

    if(allAnswered) {
        const percentage = Math.round((score / activeQuiz.length) * 100);
        const progress = getProgress();
        const previous = progress[topic.id] || { bestScore: 0, attempts: 0 };
        const stageStats = buildStageStatsForProgress(answeredQuestions, activeQuiz.length);
        progress[topic.id] = {
            bestScore: Math.max(previous.bestScore || 0, percentage),
            attempts: (previous.attempts || 0) + 1,
            completed: percentage >= 80,
            missed: missedQuestions.length,
            stageStats,
            updatedAt: new Date().toISOString()
        };
        saveProgress(progress);
        updateMistakesAfterQuiz(topic, answeredQuestions);
        lastMissedQuestions = missedQuestions;
        retryMissedBtn.classList.toggle('hidden', missedQuestions.length === 0);

        const stageSummary = buildStageSummaryMarkup(answeredQuestions, activeQuiz.length);
        quizResults.innerHTML = `
            <p>${activeQuiz.length}문제 중 ${score}문제 정답 (${percentage}%). ${percentage >= 80 ? '이 과목은 완료 처리됐습니다.' : '80% 이상이면 완료입니다. 다시 가봅시다.'}</p>
            <div class="stage-results" aria-label="단계별 결과">${stageSummary}</div>
        `;
        if(percentage >= 80) {
            quizResults.style.background = 'rgba(16, 185, 129, 0.2)'; // Green background
            quizResults.style.color = 'var(--correct-color)';
        } else {
            quizResults.style.background = 'rgba(239, 68, 68, 0.2)'; // Red background
            quizResults.style.color = 'var(--incorrect-color)';
        }
        renderSidebar();
        updateDashboard();
        buildDailyRoutine(false);
        renderMistakesNotebook();
        const saved = getLessonProgress(topic.id);
        topHeaderP.textContent = `최고 점수 ${saved.bestScore}% · 시도 ${saved.attempts}회 · 틀린 문제 ${saved.missed}개`;
    } else {
        quizResults.innerHTML = '';
        quizResults.style.background = 'transparent';
    }
});

retryMissedBtn.addEventListener('click', () => {
    if (!lastMissedQuestions.length) return;
    renderQuiz(lastMissedQuestions);
    quizResults.innerHTML = '<p>틀린 문제만 다시 풀어봅니다. 문장을 소리 내서 한 번 읽고 고르세요.</p>';
    quizResults.style.background = 'rgba(59, 130, 246, 0.14)';
    quizResults.style.color = 'var(--text-color)';
    retryMissedBtn.classList.add('hidden');
});

showAllBtn.addEventListener('click', () => {
    visibleMode = 'all';
    showAllBtn.classList.add('active');
    showReviewBtn.classList.remove('active');
    renderSidebar();
});

showReviewBtn.addEventListener('click', () => {
    visibleMode = 'review';
    showReviewBtn.classList.add('active');
    showAllBtn.classList.remove('active');
    renderSidebar();
});

document.querySelectorAll('.level-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
        levelFilter = chip.dataset.level;
        document.querySelectorAll('.level-chip').forEach((c) => c.classList.toggle('active', c === chip));
        renderSidebar();
    });
});

resetProgressBtn.addEventListener('click', () => {
    const confirmed = window.confirm('저장된 학습 진행률을 모두 초기화할까요?');
    if (!confirmed) return;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(DAILY_KEY);
    localStorage.removeItem(MISTAKES_KEY);
    renderSidebar();
    updateDashboard();
    buildDailyRoutine(true);
    renderMistakesNotebook();
    if (grammarData.length > 0) {
        selectTopic(0);
    }
});

refreshRoutineBtn.addEventListener('click', () => {
    buildDailyRoutine(true);
});

startNewLessonBtn.addEventListener('click', () => {
    const index = findLessonIndexById(routine?.newLessonId);
    if (index >= 0) selectTopic(index);
});

startReviewLessonBtn.addEventListener('click', () => {
    const index = findLessonIndexById(routine?.reviewLessonId);
    if (index >= 0) selectTopic(index);
});

startSpeakingBtn.addEventListener('click', showSpeakingTraining);

finishSpeakingBtn.addEventListener('click', () => {
    speakingSentences.forEach(sentence => spokenSentenceIds.add(sentence.id));
    persistSpeakingProgress();
    renderSpeakingSentence();
});

prevSentenceBtn.addEventListener('click', () => {
    if (speakingIndex > 0) {
        speakingIndex--;
        renderSpeakingSentence();
    }
});

nextSentenceBtn.addEventListener('click', () => {
    if (speakingIndex < speakingSentences.length - 1) {
        speakingIndex++;
        renderSpeakingSentence();
    }
});

toggleAnswerBtn.addEventListener('click', () => {
    const hidden = speakingEn.classList.toggle('hidden');
    toggleAnswerBtn.textContent = hidden ? '영어 보기' : '영어 가리기';
});

markSpokenBtn.addEventListener('click', () => {
    const sentence = speakingSentences[speakingIndex];
    if (!sentence) return;
    spokenSentenceIds.add(sentence.id);
    persistSpeakingProgress();
    renderSpeakingSentence();
    if (speakingIndex < speakingSentences.length - 1) {
        speakingIndex++;
        renderSpeakingSentence();
    }
});

reviewMistakesBtn.addEventListener('click', () => {
    visibleMode = 'review';
    showReviewBtn.classList.add('active');
    showAllBtn.classList.remove('active');
    renderSidebar();
    const firstMistake = getSortedMistakes().find(item => !item.lastCorrectAt || item.lastMissedAt > item.lastCorrectAt);
    if (!firstMistake) return;
    const index = findLessonIndexById(firstMistake.lessonId);
    if (index >= 0) selectTopic(index);
});

clearMistakesBtn.addEventListener('click', () => {
    const confirmed = window.confirm('오답노트를 모두 비울까요? 과목 진행률은 유지됩니다.');
    if (!confirmed) return;
    localStorage.removeItem(MISTAKES_KEY);
    updateDashboard();
    renderMistakesNotebook();
});

startMistakeQuizBtn.addEventListener('click', startMistakeQuiz);

submitMistakeQuizBtn.addEventListener('click', submitMistakeQuiz);

closeMistakeQuizBtn.addEventListener('click', () => {
    mistakeQuizSection.classList.add('hidden');
});

// Initialize app
init();
