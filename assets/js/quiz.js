const interestEl = document.getElementById('interest');
const loadBtn = document.getElementById('loadQuiz');
const questionsContainer = document.getElementById('questions');
const submitBtn = document.getElementById('submit');
const resetBtn = document.getElementById('reset');
const recArea = document.getElementById('recommendations');

/* ---------------------------
   Career-based Dataset
---------------------------- */
const DATA = {
    Science: {
        questions: [
            {
                id: 's1',
                text: 'Do you enjoy solving mathematical problems?',
                choices: [
                    { text: 'Yes', scores: { "Data Analyst": 2, "Mathematician": 2 } },
                    { text: 'No', scores: { "Biologist": 1 } }
                ]
            },
            {
                id: 's2',
                text: 'Do you like conducting experiments?',
                choices: [
                    { text: 'Yes', scores: { "Physicist": 2, "Chemist": 2 } },
                    { text: 'No', scores: { "Software Developer": 1 } }
                ]
            },
            {
                id: 's3',
                text: 'Are you curious about how the universe works?',
                choices: [
                    { text: 'Yes', scores: { "Astronomer": 2, "Physicist": 2 } },
                    { text: 'No', scores: { "Biologist": 1 } }
                ]
            },
            {
                id: 's4',
                text: 'Do you prefer lab work over field work?',
                choices: [
                    { text: 'Yes', scores: { "Microbiologist": 2, "Chemist": 2 } },
                    { text: 'No', scores: { "Geologist": 1 } }
                ]
            }
        ]
    },

    Commerce: {
        questions: [
            {
                id: 'c1',
                text: 'Do you like dealing with numbers and finance?',
                choices: [
                    { text: 'Yes', scores: { "Accountant": 2, "Financial Analyst": 2 } },
                    { text: 'No', scores: { "Business Manager": 1 } }
                ]
            },
            {
                id: 'c2',
                text: 'Do you enjoy analyzing markets and trends?',
                choices: [
                    { text: 'Yes', scores: { "Economist": 2, "Investment Banker": 2 } },
                    { text: 'No', scores: { "Entrepreneur": 1 } }
                ]
            },
            {
                id: 'c3',
                text: 'Would you like to run your own business someday?',
                choices: [
                    { text: 'Yes', scores: { "Entrepreneur": 2, "Business Manager": 2 } },
                    { text: 'No', scores: { "Accountant": 1 } }
                ]
            }
        ]
    },

    Arts: {
        questions: [
            {
                id: 'a1',
                text: 'Do you enjoy creative activities?',
                choices: [
                    { text: 'Yes', scores: { "Artist": 2, "Writer": 2 } },
                    { text: 'No', scores: { "Historian": 1 } }
                ]
            },
            {
                id: 'a2',
                text: 'Do you like performing on stage?',
                choices: [
                    { text: 'Yes', scores: { "Actor": 2, "Musician": 2 } },
                    { text: 'No', scores: { "Philosopher": 1 } }
                ]
            },
            {
                id: 'a3',
                text: 'Do you enjoy studying human culture and society?',
                choices: [
                    { text: 'Yes', scores: { "Anthropologist": 2, "Sociologist": 2 } },
                    { text: 'No', scores: { "Historian": 1 } }
                ]
            }
        ]
    },

    Hospitality: {
        questions: [
            {
                id: 'h1',
                text: 'Do you like managing events and serving people?',
                choices: [
                    { text: 'Yes', scores: { "Hotel Manager": 2, "Event Planner": 2 } },
                    { text: 'No', scores: { "Chef": 1 } }
                ]
            },
            {
                id: 'h2',
                text: 'Do you enjoy cooking or food presentation?',
                choices: [
                    { text: 'Yes', scores: { "Chef": 2, "Food Technologist": 2 } },
                    { text: 'No', scores: { "Travel Agent": 1 } }
                ]
            },
            {
                id: 'h3',
                text: 'Would you enjoy working in travel and tourism?',
                choices: [
                    { text: 'Yes', scores: { "Tour Guide": 2, "Hospitality Manager": 2 } },
                    { text: 'No', scores: { "Hotel Manager": 1 } }
                ]
            }
        ]
    },

    Construction: {
        questions: [
            {
                id: 'co1',
                text: 'Do you like designing or building structures?',
                choices: [
                    { text: 'Yes', scores: { "Civil Engineer": 2, "Architect": 2 } },
                    { text: 'No', scores: { "Project Manager": 1 } }
                ]
            },
            {
                id: 'co2',
                text: 'Do you enjoy working with construction materials?',
                choices: [
                    { text: 'Yes', scores: { "Civil Engineer": 2, "Structural Engineer": 2 } },
                    { text: 'No', scores: { "Interior Designer": 1 } }
                ]
            },
            {
                id: 'co3',
                text: 'Would you like to oversee building projects?',
                choices: [
                    { text: 'Yes', scores: { "Construction Manager": 2, "Project Manager": 2 } },
                    { text: 'No', scores: { "Architect": 1 } }
                ]
            }
        ]
    },

    Technology: {
        questions: [
            {
                id: 't1',
                text: 'Do you enjoy working with computers?',
                choices: [
                    { text: 'Yes', scores: { "Software Developer": 2, "IT Specialist": 2 } },
                    { text: 'No', scores: { "Data Scientist": 1 } }
                ]
            },
            {
                id: 't2',
                text: 'Do you like creating software or apps?',
                choices: [
                    { text: 'Yes', scores: { "App Developer": 2, "Software Engineer": 2 } },
                    { text: 'No', scores: { "Network Administrator": 1 } }
                ]
            },
            {
                id: 't3',
                text: 'Do you enjoy solving logical puzzles?',
                choices: [
                    { text: 'Yes', scores: { "AI Specialist": 2, "Cybersecurity Analyst": 2 } },
                    { text: 'No', scores: { "IT Support Specialist": 1 } }
                ]
            }
        ]
    },

    Law: {
        questions: [
            {
                id: 'l1',
                text: 'Do you like debating and analyzing rules?',
                choices: [
                    { text: 'Yes', scores: { "Lawyer": 2, "Political Analyst": 2 } },
                    { text: 'No', scores: { "Sociologist": 1 } }
                ]
            },
            {
                id: 'l2',
                text: 'Do you enjoy reading about justice and rights?',
                choices: [
                    { text: 'Yes', scores: { "Human Rights Advocate": 2, "Judge": 2 } },
                    { text: 'No', scores: { "Political Analyst": 1 } }
                ]
            },
            {
                id: 'l3',
                text: 'Would you like to become a judge or lawyer?',
                choices: [
                    { text: 'Yes', scores: { "Judge": 2, "Lawyer": 2 } },
                    { text: 'No', scores: { "Public Administrator": 1 } }
                ]
            }
        ]
    },

    Education: {
        questions: [
            {
                id: 'e1',
                text: 'Do you like teaching and guiding others?',
                choices: [
                    { text: 'Yes', scores: { "Teacher": 2, "Education Policy Analyst": 2 } },
                    { text: 'No', scores: { "Psychologist": 1 } }
                ]
            },
            {
                id: 'e2',
                text: 'Do you enjoy mentoring children or students?',
                choices: [
                    { text: 'Yes', scores: { "Early Childhood Educator": 2, "Teacher": 2 } },
                    { text: 'No', scores: { "Education Policy Analyst": 1 } }
                ]
            },
            {
                id: 'e3',
                text: 'Do you want to research how people learn?',
                choices: [
                    { text: 'Yes', scores: { "Educational Psychologist": 2, "Special Education Teacher": 2 } },
                    { text: 'No', scores: { "School Administrator": 1 } }
                ]
            }
        ]
    }
};

/* ---------------------------
   App Logic
---------------------------- */
function populateDropdown() {
    interestEl.innerHTML = '';
    const blank = document.createElement('option');
    blank.value = '';
    blank.textContent = '-- choose interest --';
    interestEl.appendChild(blank);
    Object.keys(DATA).forEach(k => {
        const opt = document.createElement('option');
        opt.value = k;
        opt.textContent = k;
        interestEl.appendChild(opt);
    });
}
populateDropdown();

loadBtn.addEventListener('click', () => {
    const key = interestEl.value;
    if (!key) { alert('Please choose an interest'); return; }
    renderQuiz(key);
});

function renderQuiz(key) {
    const spec = DATA[key];
    questionsContainer.innerHTML = '';
    recArea.innerHTML = '';
    if (!spec) {
        questionsContainer.innerHTML = '<p style="color:var(--muted)">No data for this interest.</p>';
        return;
    }
    spec.questions.forEach((q, idx) => {
        const qdiv = document.createElement('div');
        qdiv.className = 'question';
        const qh = document.createElement('div');
        qh.innerHTML = `<strong>Q${idx + 1}.</strong> ${q.text}`;
        const choices = document.createElement('div');
        choices.className = 'choices';
        q.choices.forEach((ch, i) => {
            const id = `${q.id}_${i}`;
            const label = document.createElement('label');
            label.innerHTML = `<input type="radio" name="${q.id}" value='${JSON.stringify(ch.scores)}' id="${id}"> ${ch.text}`;
            choices.appendChild(label);
        });
        qdiv.appendChild(qh);
        qdiv.appendChild(choices);
        questionsContainer.appendChild(qdiv);
    });
}

submitBtn.addEventListener('click', () => {
    const key = interestEl.value;
    if (!key) { alert('Choose an interest'); return; }
    const spec = DATA[key];
    if (!spec) { alert('No quiz data'); return; }

    const scoreTotals = {};
    let anyAnswered = false;
    spec.questions.forEach(q => {
        const sel = document.querySelector(`input[name='${q.id}']:checked`);
        if (sel) {
            anyAnswered = true;
            const scores = JSON.parse(sel.value);
            Object.keys(scores).forEach(s => {
                scoreTotals[s] = (scoreTotals[s] || 0) + scores[s];
            });
        }
    });
    if (!anyAnswered) { alert('Please answer at least one question'); return; }

    const scored = Object.keys(scoreTotals).map(s => ({ career: s, score: scoreTotals[s] }));
    scored.sort((a, b) => b.score - a.score);
    const top = scored.slice(0, 5);

    recArea.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'result';
    const title = document.createElement('div');
    title.innerHTML = `<strong>Recommended Careers</strong>`;
    card.appendChild(title);

    const maxScore = top[0].score;
    const colors = ["#0f62fe", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6"];
    top.forEach((item, idx) => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        const fill = document.createElement('div');
        fill.className = 'bar-fill';
        fill.style.background = colors[idx % colors.length];
        fill.textContent = `${item.career} — ${item.score}`;
        bar.appendChild(fill);
        card.appendChild(bar);

        setTimeout(() => {
            const pct = (item.score / maxScore) * 100;
            fill.style.width = pct + "%";
        }, 100);
    });

    recArea.appendChild(card);
});

resetBtn.addEventListener('click', () => {
    questionsContainer.innerHTML = '';
    recArea.innerHTML = '';
    interestEl.selectedIndex = 0;
});
