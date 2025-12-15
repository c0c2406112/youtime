// 診断質問データ
const studentQuestions = [
    {
        question: "Q1. テストとレポート、どちらがまだマシ？",
        optionA: "テストで評価される方が良い",
        optionB: "レポートで評価される方が良い"
    },
    {
        question: "Q2. グループワークは好き？苦手？",
        optionA: "人と協力して進める授業が好き",
        optionB: "1人で集中して進めたい"
    },
    {
        question: "Q3. 座学（講義中心）と実習（手を動かす授業）、どちらが好き？",
        optionA: "講義を聞いて考える方が好き",
        optionB: "実習・演習で手を動かす方が好き"
    },
    {
        question: "Q4. プログラミングには興味がある？",
        optionA: "プログラミングに興味がある",
        optionB: "あまり興味がない"
    },
    {
        question: "Q5. 科学・技術への興味は？",
        optionA: "科学・IT・技術に興味がある",
        optionB: "そこまで興味がない"
    },
    {
        question: "Q6. 教科書を使う授業はどう感じる？",
        optionA: "教科書を使って進める授業が良い",
        optionB: "教科書より実践・スライド中心が良い"
    },
    {
        question: "Q7. 将来のキャリアに対しての考え方は？",
        optionA: "大学のうちに専門性を身につけたい",
        optionB: "まだ決まっていないので幅広く学びたい"
    }
];

const generalQuestions = [
    {
        question: "Q1. 授業スタイルはどちらが合いそう？",
        optionA: "講義を聞いて知識を整理する方が好き",
        optionB: "ワークや実習など手を動かしながら学びたい"
    },
    {
        question: "Q2. 学び直しの目的は？",
        optionA: "スキル・資格を取ってキャリアアップしたい",
        optionB: "興味・教養を広げたい"
    },
    {
        question: "Q3. 実務経験を学びに活かしたい？",
        optionA: "これまでの仕事経験を活かして学びたい",
        optionB: "経験とは関係なく新しい知識を得たい"
    },
    {
        question: "Q4. 学び方のスタイルは？",
        optionA: "自分で調べたり考えながら進めるのが得意",
        optionB: "用意された教材・手順に沿って学びたい"
    },
    {
        question: "Q5. 将来像に近いのはどちら？",
        optionA: "専門性を身につけてキャリアを変えたい",
        optionB: "幅広い知識を得て視野を広げたい"
    },
    {
        question: "Q6. 課題の量については？",
        optionA: "毎週少しずつ課題が出る方が進めやすい",
        optionB: "課題は少なめで、試験で評価されたい"
    }
];

// グローバル変数
let currentUserType = '';
let currentQuestionIndex = 0;
let answers = {};
let questions = [];

// 画面切り替え
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// 診断開始
function startDiagnosis(userType) {
    currentUserType = userType;
    currentQuestionIndex = 0;
    answers = {};
    questions = userType === 'student' ? studentQuestions : generalQuestions;
    
    document.getElementById('total-questions').textContent = questions.length;
    
    showScreen('diagnosis-screen');
    displayQuestion();
}

// 質問表示
function displayQuestion() {
    const question = questions[currentQuestionIndex];
    document.getElementById('current-question').textContent = currentQuestionIndex + 1;
    document.getElementById('question-text').textContent = question.question;
    document.getElementById('option-a-text').textContent = question.optionA;
    document.getElementById('option-b-text').textContent = question.optionB;
    
    // プログレスバー更新
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    document.getElementById('progress').style.width = progress + '%';
    
    // 選択状態をリセット
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // 戻るボタンの表示/非表示（最初の質問では非表示）
    const backBtn = document.getElementById('back-btn');
    backBtn.style.display = currentQuestionIndex > 0 ? 'block' : 'none';
    
    // ホームボタンの表示/非表示（最初の質問のみ表示）
    const homeBtn = document.getElementById('home-btn');
    homeBtn.style.display = currentQuestionIndex === 0 ? 'block' : 'none';
}

// ホーム画面に戻る
function goHome() {
    showScreen('start-screen');
}

// 回答選択
function selectAnswer(answer) {
    answers[`q${currentQuestionIndex + 1}`] = answer;
    
    // ボタンのアニメーション
    const selectedBtn = document.getElementById(`option-${answer.toLowerCase()}`);
    selectedBtn.classList.add('selected');
    
    setTimeout(() => {
        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            displayQuestion();
        } else {
            showResult();
        }
    }, 300);
}

// 前の質問に戻る
function goBack() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

// タイプ判定ロジック
function determineUserType() {
    let scores = {
        theorist: 0,      // 理論派
        practical: 0,     // 実践派
        collaborator: 0,  // 協働派
        explorer: 0,      // 探求派
        specialist: 0     // 専門追求
    };
    
    if (currentUserType === 'student') {
        // Q1: テスト vs レポート
        if (answers.q1 === 'A') {
            scores.theorist += 2;
        } else {
            scores.practical += 1;
            scores.collaborator += 1;
        }
        
        // Q2: グループワーク
        if (answers.q2 === 'A') {
            scores.collaborator += 3;
        } else {
            scores.theorist += 1;
            scores.specialist += 1;
        }
        
        // Q3: 講義 vs 実習
        if (answers.q3 === 'A') {
            scores.theorist += 2;
        } else {
            scores.practical += 3;
        }
        
        // Q4: プログラミング興味
        if (answers.q4 === 'A') {
            scores.practical += 2;
            scores.specialist += 2;
        } else {
            scores.explorer += 2;
        }
        
        // Q5: 科学・技術興味
        if (answers.q5 === 'A') {
            scores.specialist += 2;
            scores.practical += 1;
        } else {
            scores.explorer += 2;
            scores.collaborator += 1;
        }
        
        // Q6: 教科書使用
        if (answers.q6 === 'A') {
            scores.theorist += 2;
        } else {
            scores.practical += 2;
        }
        
        // Q7: キャリア志向
        if (answers.q7 === 'A') {
            scores.specialist += 3;
        } else {
            scores.explorer += 3;
        }
    } else {
        // 一般人向け
        // Q1: 講義 vs 実習
        if (answers.q1 === 'A') {
            scores.theorist += 3;
        } else {
            scores.practical += 3;
        }
        
        // Q2: 目的
        if (answers.q2 === 'A') {
            scores.specialist += 3;
        } else {
            scores.explorer += 3;
        }
        
        // Q3: 実務経験
        if (answers.q3 === 'A') {
            scores.practical += 2;
            scores.collaborator += 1;
        } else {
            scores.theorist += 1;
            scores.explorer += 2;
        }
        
        // Q4: 学び方
        if (answers.q4 === 'A') {
            scores.specialist += 2;
            scores.practical += 1;
        } else {
            scores.theorist += 2;
        }
        
        // Q5: 将来像
        if (answers.q5 === 'A') {
            scores.specialist += 3;
        } else {
            scores.explorer += 3;
        }
        
        // Q6: 課題量
        if (answers.q6 === 'A') {
            scores.practical += 2;
            scores.collaborator += 1;
        } else {
            scores.theorist += 2;
        }
    }
    
    // 最高スコアのタイプを返す
    let maxScore = 0;
    let resultType = 'explorer';
    
    for (const [type, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            resultType = type;
        }
    }
    
    return resultType;
}

// おすすめ授業を取得
function getRecommendedCourses(userTypeKey) {
    let recommended = [];
    
    switch (userTypeKey) {
        case 'theorist':
            recommended = coursesData.filter(c => 
                c.style.includes('講義') && 
                (c.tags.includes('テスト評価') || c.hasTextbook)
            );
            break;
        case 'practical':
            recommended = coursesData.filter(c => 
                c.style.includes('実習') || c.hasProgramming
            );
            break;
        case 'collaborator':
            recommended = coursesData.filter(c => 
                c.hasGroupWork || c.hasPresentation
            );
            break;
        case 'explorer':
            recommended = coursesData.filter(c => 
                c.tags.includes('基礎') || c.difficulty === '易しい' || c.difficulty === '標準'
            );
            break;
        case 'specialist':
            recommended = coursesData.filter(c => 
                c.tags.includes('専門') || c.hasProgramming || c.tags.includes('AI') || c.tags.includes('データ分析')
            );
            break;
    }
    
    // 重複排除して最大5件返す
    return recommended.slice(0, 5);
}

// おすすめ理由を生成
function getRecommendReason(course, userTypeKey) {
    const reasons = {
        theorist: [
            `${course.evaluation}という評価方法で、しっかりテストで実力を確認できます。`,
            `講義中心の授業で、知識を体系的に学べます。`,
            course.hasTextbook ? `教科書を使ってじっくり学べます。` : ``
        ],
        practical: [
            `${course.style}の授業で、実際に手を動かしながら学べます。`,
            course.hasProgramming ? `プログラミングスキルを実践的に身につけられます。` : ``,
            `課題に取り組むことでスキルが着実に身につきます。`
        ],
        collaborator: [
            course.hasGroupWork ? `グループワークを通じて協力しながら学べます。` : ``,
            course.hasPresentation ? `プレゼンスキルも磨けます。` : ``,
            `他の学生と刺激を受けながら成長できます。`
        ],
        explorer: [
            `${course.name}は基礎をしっかり学べる授業です。`,
            `幅広い知識の土台作りに最適です。`,
            `将来の専門選択に役立つ基礎力が身につきます。`
        ],
        specialist: [
            `${course.name}で専門的なスキルを深められます。`,
            course.hasProgramming ? `実践的なプログラミング能力が身につきます。` : ``,
            `将来のキャリアに直結する専門知識を学べます。`
        ]
    };
    
    const reasonList = reasons[userTypeKey].filter(r => r !== '');
    return reasonList[Math.floor(Math.random() * reasonList.length)] || `あなたの学習スタイルに合った授業です。`;
}

// 結果表示
function showResult() {
    const userTypeKey = determineUserType();
    const userTypeInfo = userTypes[userTypeKey];
    const recommendedCourses = getRecommendedCourses(userTypeKey);
    
    document.getElementById('user-type-title').textContent = userTypeInfo.title;
    document.getElementById('user-type-description').textContent = userTypeInfo.description;
    
    // 回答データをJSON形式で保存（Dify連携用）
    const answerData = {
        user_type: currentUserType,
        ...answers,
        result_type: userTypeKey
    };
    console.log('診断結果JSON:', JSON.stringify(answerData, null, 2));
    
    // おすすめ授業リスト作成
    const courseListEl = document.getElementById('course-list');
    courseListEl.innerHTML = '';
    
    recommendedCourses.forEach(course => {
        const reason = getRecommendReason(course, userTypeKey);
        const tags = course.tags.slice(0, 3).map(t => `<span>${t}</span>`).join('');
        
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <h4>${course.name}</h4>
            <div class="course-info">
                <span>${course.semester}</span>
                <span>${course.time}</span>
                <span>${course.required ? '必修' : '選択'}</span>
            </div>
            <div class="course-info">${tags}</div>
            <div class="reason">${reason}</div>
        `;
        courseListEl.appendChild(courseCard);
    });
    
    showScreen('result-screen');
}

// もう一度診断
function restartDiagnosis() {
    showScreen('start-screen');
}

// 全授業一覧表示
function showAllCourses() {
    renderAllCourses(coursesData);
    showScreen('courses-screen');
}

// 授業フィルタリング
function filterCourses() {
    const semester = document.getElementById('semester-filter').value;
    const feature = document.getElementById('feature-filter').value;
    
    let filtered = coursesData;
    
    if (semester !== 'all') {
        filtered = filtered.filter(c => c.semester === semester);
    }
    
    if (feature !== 'all') {
        if (feature === 'プレゼンあり') {
            filtered = filtered.filter(c => c.hasPresentation);
        } else if (feature === '教科書あり') {
            filtered = filtered.filter(c => c.hasTextbook);
        } else if (feature === '実習中心') {
            filtered = filtered.filter(c => c.style.includes('実習'));
        }
    }
    
    renderAllCourses(filtered);
}

// 授業一覧レンダリング
function renderAllCourses(courses) {
    const listEl = document.getElementById('all-courses-list');
    listEl.innerHTML = '';
    
    if (courses.length === 0) {
        listEl.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">該当する授業がありません</p>';
        return;
    }
    
    courses.forEach(course => {
        const tags = course.tags.slice(0, 3).map(t => `<span>${t}</span>`).join('');
        
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <h4>${course.name}</h4>
            <div class="course-info">
                <span>${course.semester}</span>
                <span>${course.time}</span>
                <span>${course.required ? '必修' : '選択'}</span>
                <span>${course.difficulty}</span>
            </div>
            <div class="course-info">${tags}</div>
            <p style="margin-top: 10px; font-size: 0.9em; color: #555;">
                <strong>評価:</strong> ${course.evaluation}
            </p>
        `;
        listEl.appendChild(courseCard);
    });
}

// 結果画面に戻る
function backToResult() {
    showScreen('result-screen');
}

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    showScreen('start-screen');
});
