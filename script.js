const defaultSyllabus = [
    {
        id: 1,
        subject: "General Hindi (High Priority)",
        title: "1. Vilom Shabd (Antonyms) + PYQ",
        desc: "60 mein se 10 number pakke. Ghatnachakra aur Hardev Bahri ke important vilom shabd.",
        notes: "• 'Akarsh' ka vilom: Vikarsh\n• 'Upkar' ka vilom: Apkar\n• 'Timir' ka vilom: Alok\n• 'Sthavar' ka vilom: Jangam\n• Tip: Upsarg (a, an, nir, vi) wale shabdon par khas dhyan dein.",
        quiz: {
            q: "'Sthavar' (स्थावर) ka sahi vilom shabd kya hai?",
            options: ["Chetan", "Jangam", "Sachar", "Chanchal"],
            ans: 1
        }
    },
    {
        id: 2,
        subject: "General Hindi (High Priority)",
        title: "2. Vakya evam Vartani Shuddhi",
        desc: "10 Marks. Matra, ling, vachan aur shabd-kram ki galtiyan pakadne ka abhyas.",
        notes: "• Shuddh Vartani: कवयित्री (Kavayitri), उज्ज्वल (Ujjwal), ज्योत्स्ना (Jyotsna), आशीर्वाद (Ashirwad).\n• Vakya Shuddhi mein punarukti (jaise 'wapas laut aaya') se bachein.",
        quiz: {
            q: "Inme se kaunsi vartani shuddh hai?",
            options: ["कवियित्री", "कवयित्री", "कविइत्री", "कवयत्री"],
            ans: 1
        }
    },
    {
        id: 3,
        subject: "GS - High Yield",
        title: "3. Uttar Pradesh Special + Census & Agriculture",
        desc: "15–18 Questions seedhe UP ke itihas, sanskriti, janganana aur krishi data se aate hain.",
        notes: "• UP ka sarvadhik saksharata wala zila: Gautam Buddha Nagar.\n• Sabse kam saksharata: Shravasti.\n• Pramukh Lok Nritya: Charkula (Braj), Kathak, Rai (Bundelkhand).",
        quiz: {
            q: "Charkula lok nritya Uttar Pradesh ke kis kshetra se sambandhit hai?",
            options: ["Purvanchal", "Bundelkhand", "Braj Kshetra", "Awadh"],
            ans: 2
        }
    },
    {
        id: 4,
        subject: "General Hindi (High Priority)",
        title: "4. Anek Shabdon Ke Liye Ek Shabd",
        desc: "10 Marks. Roz 35–40 one-word substitutions yaad karein.",
        notes: "• Jo sab kuch janta ho: Sarvagya\n• Jiske aane ki tithi na ho: Atithi\n• Jo pahle kabhi na hua ho: Abhutpurva\n• Jise jeeta na ja sake: Ajeya",
        quiz: {
            q: "'Jo pahle kabhi na hua ho' ke liye ek shabd kya hoga?",
            options: ["Anupam", "Abhutpurva", "Apurva", "Adwitiya"],
            ans: 1
        }
    },
    {
        id: 5,
        subject: "GS - Core",
        title: "5. Indian National Movement (1857–1947)",
        desc: "Modern History se sabse zyada sawal aate hain—chronology (kram) par focus karein.",
        notes: "• 1905: Bangal Vibhajan & Swadeshi Andolan\n• 1916: Lucknow Pact (Congress-League samjhauta)\n• 1920: Asahyog Andolan\n• 1930: Dandi March & Savinay Avagya\n• 1942: Bharat Chhodo Andolan",
        quiz: {
            q: "1916 ke prasiddh Lucknow Adhiveshan ki adhyakshta kisne ki thi?",
            options: ["Ambika Charan Mazumdar", "Bal Gangadhar Tilak", "Annie Besant", "Moti Lal Nehru"],
            ans: 0
        }
    },
    {
        id: 6,
        subject: "General Hindi (High Priority)",
        title: "6. Tatsam evam Tadbhav Shabd",
        desc: "10 Marks. Sanskrit se aaye shabd (Tatsam) aur unke badle roop (Tadbhav).",
        notes: "• Ksheer (Tatsam) -> Kheer (Tadbhav)\n• Ghrit -> Ghee\n• Akshi -> Aankh\n• Shring -> Seeng\n• Rule: 'क्ष, त्र, ज्ञ, श्र' wale shabd aksar Tatsam hote hain.",
        quiz: {
            q: "'Akshi' (अक्षि) ka tadbhav roop kya hai?",
            options: ["Akshar", "Aankh", "Aakash", "Amrit"],
            ans: 1
        }
    },
    {
        id: 7,
        subject: "General Hindi (High Priority)",
        title: "7. Visheshya evam Visheshan",
        desc: "10 Marks. Sabse tricky topic—visheshan ki pahchan aur pravisheshan par extra focus.",
        notes: "• Visheshya: Jiski visheshta batayi jaye (Sangya/Sarvanam).\n• Visheshan: Jo visheshta bataye.\n• Udaharan: 'Kala Ghoda' mein 'Kala' visheshan aur 'Ghoda' visheshya hai.",
        quiz: {
            q: "'Ramesh bahut tez daudta hai' mein 'bahut' shabd kya hai?",
            options: ["Visheshya", "Pravisheshan", "Sarvanam", "Kriya"],
            ans: 1
        }
    },
    {
        id: 8,
        subject: "General Hindi (High Priority)",
        title: "8. Paryayvachi Shabd (Synonyms)",
        desc: "10 Marks. Nadi, Kamal, Surya, Indra, Agni, aur Vishnu ke paryayvachi sabse zaroori hain.",
        notes: "• Kamal: Jalaj, Pankaj, Neeraj, Saroj, Arvind, Indivar.\n• Surya: Dinkar, Diwakar, Bhaskar, Aditya, Martand.\n• Agni: Anal, Pavak, Hutashan, Vaishwanar.",
        quiz: {
            q: "Inme se kaunsa 'Kamal' ka paryayvachi nahi hai?",
            options: ["Indivar", "Jalad", "Pankaj", "Saroj"],
            ans: 1
        }
    }
];

const defaultMonths = [
    { id: "feb26", name: "Feb 2026", notes: "Feb 2026 PDF Notes slot: Union Budget 2026-27 highlights, UP Budget key allocations.", q: "Feb 2026 Current Affairs PDF revision complete?", options: ["Haan, PDF Notes padh liye", "Abhi padhna baaki hai"], ans: 0 },
    { id: "mar26", name: "Mar 2026", notes: "March 2026 PDF Notes slot: International summits, sports awards aur UP schemes.", q: "March 2026 ke sabhi one-liners revise ho gaye?", options: ["Haan, Complete", "Pending"], ans: 0 },
    { id: "apr26", name: "Apr 2026", notes: "April 2026 PDF Notes slot.", q: "April 2026 Current Affairs Quiz Done?", options: ["Yes, Unlock May 2026", "No"], ans: 0 },
    { id: "may26", name: "May 2026", notes: "May 2026 PDF Notes slot.", q: "May 2026 Current Affairs Quiz Done?", options: ["Yes, Unlock June 2026", "No"], ans: 0 },
    { id: "jun26", name: "Jun 2026", notes: "June 2026 PDF Notes slot.", q: "June 2026 Current Affairs Quiz Done?", options: ["Yes, Unlock July 2026", "No"], ans: 0 },
    { id: "jul26", name: "Jul 2026", notes: "July 2026 PDF Notes slot.", q: "July 2026 Current Affairs Quiz Done?", options: ["Yes, Unlock Aug 2026", "No"], ans: 0 },
    { id: "aug26", name: "Aug 2026", notes: "August 2026 PDF Notes slot.", q: "August 2026 Current Affairs Quiz Done?", options: ["Yes, Unlock Sep 2026", "No"], ans: 0 },
    { id: "sep26", name: "Sep 2026", notes: "September 2026 PDF Notes slot.", q: "September 2026 Current Affairs Quiz Done?", options: ["Yes, Unlock Oct 2026", "No"], ans: 0 },
    { id: "oct26", name: "Oct 2026", notes: "October 2026 PDF Notes slot.", q: "October 2026 Current Affairs Quiz Done?", options: ["Yes, Unlock Nov 2026", "No"], ans: 0 },
    { id: "nov26", name: "Nov 2026", notes: "November 2026 PDF Notes slot.", q: "November 2026 Current Affairs Quiz Done?", options: ["Yes, Unlock Dec 2026", "No"], ans: 0 },
    { id: "dec26", name: "Dec 2026", notes: "December 2026 PDF Notes slot.", q: "December 2026 Current Affairs Quiz Done?", options: ["Yes, All 2026 CA Complete!", "No"], ans: 0 }
];

let syllabusData = JSON.parse(localStorage.getItem('roaro_syllabus')) || defaultSyllabus;
let currentStepIndex = parseInt(localStorage.getItem('roaro_step'), 10) || 0;
let caData = JSON.parse(localStorage.getItem('roaro_ca')) || defaultMonths;
let currentCaIndex = parseInt(localStorage.getItem('roaro_ca_step'), 10) || 0;

function saveState() {
    localStorage.setItem('roaro_syllabus', JSON.stringify(syllabusData));
    localStorage.setItem('roaro_step', currentStepIndex);
    localStorage.setItem('roaro_ca', JSON.stringify(caData));
    localStorage.setItem('roaro_ca_step', currentCaIndex);
}

function renderDashboard() {
    const percent = Math.min(100, Math.round((currentStepIndex / syllabusData.length) * 100));
    document.getElementById('overall-percent').innerText = percent + "%";
    document.getElementById('overall-bar').style.width = percent + "%";

    if (currentStepIndex < syllabusData.length) {
        const active = syllabusData[currentStepIndex];
        document.getElementById('active-topic-title').innerText = `${active.subject}: ${active.title}`;
        document.getElementById('active-topic-desc').innerText = active.desc;
    } else {
        document.getElementById('active-topic-title').innerText = "🎉 Badhai Ho! Poora Syllabus Complete Ho Gaya Hai!";
        document.getElementById('active-topic-desc').innerText = "Ab aap Full-Length Mock Tests aur Current Affairs Revision par focus karein.";
    }

    const roadmapContainer = document.getElementById('roadmap-list');
    roadmapContainer.innerHTML = "";
    syllabusData.forEach((item, idx) => {
        let statusClass = "locked";
        let statusBadge = "🔒 Locked";
        if (idx < currentStepIndex) {
            statusClass = "completed";
            statusBadge = "✅ Completed";
        } else if (idx === currentStepIndex) {
            statusClass = "active";
            statusBadge = "▶️ ACTIVE NOW";
        }

        const div = document.createElement('div');
        div.className = `roadmap-item ${statusClass}`;
        div.id = `step-${idx}`;
        div.innerHTML = `
            <div>
                <div class="step-title">${item.title}</div>
                <div class="step-meta">${item.subject}</div>
            </div>
            <div class="step-status">${statusBadge}</div>
        `;
        roadmapContainer.appendChild(div);
    });

    const caContainer = document.getElementById('ca-grid');
    caContainer.innerHTML = "";
    caData.forEach((m, idx) => {
        let statusClass = "locked";
        let btnHtml = `<small>🔒 Locked</small>`;
        if (idx < currentCaIndex) {
            statusClass = "completed";
            btnHtml = `<button class="btn btn-outline" style="padding:4px 8px; font-size:0.75rem;" onclick="openCaModal(${idx})">✅ Revise</button>`;
        } else if (idx === currentCaIndex) {
            statusClass = "active";
            btnHtml = `<button class="btn btn-primary" style="padding:5px 10px; font-size:0.75rem;" onclick="openCaModal(${idx})">▶️ Open PDF &amp; Quiz</button>`;
        }

        const card = document.createElement('div');
        card.className = `ca-card ${statusClass}`;
        card.innerHTML = `
            <div class="ca-month-title">${m.name}</div>
            ${btnHtml}
        `;
        caContainer.appendChild(card);
    });
}

function openNotesModal() {
    if (currentStepIndex >= syllabusData.length) return;
    const active = syllabusData[currentStepIndex];
    document.getElementById('modal-title').innerText = "📖 " + active.title;
    document.getElementById('modal-body').innerHTML = `
        <div class="notes-box">${active.notes}</div>
        <button class="btn btn-success" onclick="startTopicQuiz()">Padh Liya -&gt; Mini Quiz Dein</button>
    `;
    document.getElementById('action-modal').style.display = 'flex';
}

function startTopicQuiz() {
    if (currentStepIndex >= syllabusData.length) return;
    const active = syllabusData[currentStepIndex];
    document.getElementById('modal-title').innerText = "⚡ Quick Check (Pass to Auto-Unlock Next)";
    const optionsHtml = active.quiz.options.map((opt, i) =>
        `<button class="quiz-option" onclick="submitTopicQuiz(${i})">${opt}</button>`
    ).join('');

    document.getElementById('modal-body').innerHTML = `
        <p style="font-weight: 600; margin-bottom: 12px;">${active.quiz.q}</p>
        ${optionsHtml}
    `;
    document.getElementById('action-modal').style.display = 'flex';
}

function submitTopicQuiz(selectedIdx) {
    const active = syllabusData[currentStepIndex];
    if (selectedIdx === active.quiz.ans) {
        currentStepIndex++;
        saveState();
        closeModal();
        renderDashboard();
        const nextEl = document.getElementById(`step-${currentStepIndex}`);
        if (nextEl) nextEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        alert("❌ Galat jawab! Ek baar notes dobara dekhein aur sahi jawab chunein.");
    }
}

function openCaModal(idx) {
    const m = caData[idx];
    document.getElementById('modal-title').innerText = `📰 ${m.name} Current Affairs (PDF Hub)`;
    const opts = m.options.map((o, i) =>
        `<button class="quiz-option" onclick="completeCaMonth(${idx}, ${i})">${o}</button>`
    ).join('');
    document.getElementById('modal-body').innerHTML = `
        <div class="notes-box"><strong>Key PDF Notes:</strong>\n${m.notes}</div>
        <p style="font-weight: 600; margin-bottom: 10px;">${m.q}</p>
        ${opts}
    `;
    document.getElementById('action-modal').style.display = 'flex';
}

function completeCaMonth(idx, selected) {
    const m = caData[idx];
    if (selected === m.ans) {
        if (idx === currentCaIndex) {
            currentCaIndex++;
            saveState();
        }
        closeModal();
        renderDashboard();
    } else {
        alert("Pehle is mahine ke PDF notes ache se padh lein!");
    }
}

function closeModal() {
    document.getElementById('action-modal').style.display = 'none';
}

function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById('tab-' + tabId).classList.add('active');
    btn.classList.add('active');
}

let timerSeconds = 150 * 60;
let timerInterval = null;

function updateTimerDisplay() {
    const hrs = String(Math.floor(timerSeconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((timerSeconds % 3600) / 60)).padStart(2, '0');
    const secs = String(timerSeconds % 60).padStart(2, '0');
    document.getElementById('timer-display').innerText = `${hrs}:${mins}:${secs}`;
}

function setTimerPreset() {
    pauseTimer();
    const select = document.getElementById('timer-subject-select');
    timerSeconds = parseInt(select.value, 10) * 60;
    document.getElementById('timer-label').innerText = select.options[select.selectedIndex].text;
    updateTimerDisplay();
}

function startTimer() {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
            timerSeconds--;
            updateTimerDisplay();
        } else {
            pauseTimer();
            alert("⏰ Target Study Session Complete! Shabash!");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    setTimerPreset();
}

function analyzeScore() {
    const gsR = parseFloat(document.getElementById('gs-right').value) || 0;
    const gsW = parseFloat(document.getElementById('gs-wrong').value) || 0;
    const hiR = parseFloat(document.getElementById('hindi-right').value) || 0;
    const hiW = parseFloat(document.getElementById('hindi-wrong').value) || 0;

    const gsNet = gsR - (gsW / 3);
    const hiNet = hiR - (hiW / 3);
    const totalNet = gsNet + hiNet;
    const negLoss = ((gsW + hiW) / 3).toFixed(2);

    let status = "";
    let advice = "";
    let bg = "";

    if (totalNet >= 135) {
        status = "🟢 SAFE ZONE (Selection Level Score)";
        bg = "rgba(16, 185, 129, 0.15)";
        advice = "Aapki taiyari behtareen hai. Naya padhne ke bajay sirf revision aur accuracy banaye rakhein.";
    } else if (totalNet >= 120) {
        status = "🟡 BORDERLINE ZONE (Cut-off ke Paas)";
        bg = "rgba(245, 158, 11, 0.15)";
        advice = `Aapke ${negLoss} marks Negative Marking mein kate hain. Tukke kam karein aur Hindi mein 55+ laane par zor dein.`;
    } else if (totalNet >= 105) {
        status = "🟠 NEEDS IMPROVEMENT";
        bg = "rgba(249, 115, 22, 0.15)";
        advice = "Hindi (Target 54+) aur UP Special + Current Affairs ko dobara revise karein.";
    } else {
        status = "🔴 DANGER ZONE";
        bg = "rgba(239, 68, 68, 0.15)";
        advice = "Abhi full mock rok kar pehle Ghatnachakra PYQ aur Hindi ke 6 basic topics ko mazboot karein.";
    }

    const resBox = document.getElementById('score-result');
    resBox.style.display = "block";
    resBox.style.background = bg;
    resBox.innerHTML = `
        <h4>${status}</h4>
        <p><strong>Total Net Score:</strong> ${totalNet.toFixed(2)} / 200 (GS: ${gsNet.toFixed(2)} | Hindi: ${hiNet.toFixed(2)})</p>
        <p><strong>Negative Marking Loss:</strong> -${negLoss} Marks</p>
        <p><strong>Sudhar Plan:</strong> ${advice}</p>
    `;
}

function saveCustomData() {
    const target = document.getElementById('import-target').value;
    const title = document.getElementById('import-title').value.trim();
    const notes = document.getElementById('import-notes').value.trim();

    if (!title || !notes) {
        alert("Kripya Title aur Notes dono bharein!");
        return;
    }

    if (target === "syllabus") {
        syllabusData.push({
            id: syllabusData.length + 1,
            subject: "Custom PDF Topic",
            title: `${syllabusData.length + 1}. ${title}`,
            desc: "Aapke custom study syllabus PDF se joda gaya topic.",
            notes: notes,
            quiz: {
                q: `Kya aapne '${title}' ke sabhi notes complete kar liye hain?`,
                options: ["Haan, Complete & Next Topic Par Jayein", "Abhi Baaki Hai"],
                ans: 0
            }
        });
    } else {
        const found = caData.find(m => m.name.toLowerCase().includes(title.toLowerCase()));
        if (found) {
            found.notes = notes;
        } else {
            caData.push({
                id: "custom_" + Date.now(),
                name: title,
                notes: notes,
                q: `${title} Current Affairs PDF revision complete?`,
                options: ["Haan, Complete", "Pending"],
                ans: 0
            });
        }
    }

    saveState();
    renderDashboard();
    document.getElementById('import-title').value = "";
    document.getElementById('import-notes').value = "";
    alert("✅ Data safaltapoorvak aapke Dashboard mein save ho gaya hai!");
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
}

renderDashboard();
