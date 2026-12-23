(function () {
    const KNOWLEDGE = [
        {
            tags: ['who', 'about', 'bio', 'mahmoud', 'faheem', 'introduce', 'yourself', 'summary', 'background'],
            answer: `Mahmoud Faheem Mohamed Faheem is a microbiologist, bioinformatician, and university Teaching Assistant based in Egypt. His work focuses on microbial genomics, antimicrobial resistance (AMR), metagenomics, bacteriophages, and building open-source scientific databases.`
        },
        {
            tags: ['education', 'degree', 'msc', 'master', 'bachelor', 'bpharm', 'diploma', 'university', 'ain shams', 'cairo'],
            answer: `**Education:**\n• **MSc in Pharmaceutical Sciences** (Microbiology & Immunology) — Faculty of Pharmacy, Ain Shams University (in progress)\n• **Postgraduate Diploma in Genomics & Bioinformatics** — Faculty of Pharmacy, Cairo University\n• **Bachelor of Pharmacy (Clinical Pharmacy)** — Faculty of Pharmacy, Cairo University`
        },
        {
            tags: ['experience', 'job', 'work', 'teaching', 'assistant', 'mti', 'october 6', '57357', 'cche', 'hospital', 'intern'],
            answer: `**Experience:**\n• **Teaching Assistant** — Dept. of Microbiology & Immunology, Modern University for Technology & Information (MTI)\n• **Research Intern (Volunteer)** — CCHE 57357 (Microbiology & Immunology Research Program, 2023–2024)\n• **Teaching & Research Assistant** — October 6 University (Biotechnology & Cell Culture Units, 2020–2022; 10 DNA/gel workshops & MCF-7 cytotoxicity assays)\n• **Research Intern** — Faculty of Pharmacy, Cairo University (Summer 2017; *Acinetobacter baumannii*)`
        },
        {
            tags: ['amr', 'b-lac', 'blac', 'database', 'gene hunters', 'portal', 'resistance', 'variant', 'lactamase'],
            answer: `**B-LAC / GENE HUNTERS (AMR Genes Database):**\nA curated relational registry cataloging **1,690+ β-lactamase resistance gene variants**, amino acid substitutions, and **3,380+ paired nucleic acid and protein sequences**, featuring interactive analytics and a BLASTp launcher.\nLive portal: https://mahmoudfaheem.github.io/amr-portal/`
        },
        {
            tags: ['coctail', 'covid', 'pubmed', 'literature', 'trial', 'text mining'],
            answer: `**COCTAIL Hub:**\nA curated literature repository mapping **1,900+ PubMed-indexed COVID-19 clinical and epidemiological trials** via systematic text mining. Presented as a poster at **ISCB 2021**.\nLive portal: https://host-pathogen.net/covid/coctail.html`
        },
        {
            tags: ['resistome', 'mge', 'pipeline', 'github', 'software', 'tool', 'phagedb', 'phage', 'bioamr'],
            answer: `**Software & Repositories:**\n• **Resistome-Lab** (GitHub): open-source CLI pipelines for resistome & mobile genetic element surveillance (\`MGEs-scanner\`, \`res-stat\`, \`meta-amr\`, \`res-map\`)\n• **PhageDB** (\`phagedb-web\`): bacteriophage genomics web portal\n• **BioAMR** (\`bioamr_portal\`): 3D protein/AMP structure viewer integrating AlphaFold DB, ESMFold, and 3Dmol.js`
        },
        {
            tags: ['skill', 'tool', 'python', 'r', 'bash', 'linux', 'bowtie', 'diamond', 'samtools', 'bedtools', 'wet lab', 'pcr', 'dna'],
            answer: `**Technical Skills:**\n• **Bioinformatics:** Bowtie2, DIAMOND, SAMtools, BEDTools, NCBI SRA Toolkit, BLAST, CARD, BV-BRC, Ensembl, metagenomics & resistome profiling\n• **Coding & Web:** Python, R (RStudio), Bash, AWK, HTML/CSS/JS, PHP, MySQL, Git/GitHub Pages\n• **Wet Lab:** DNA extraction/purification, PCR, gel electrophoresis, microscopy, cell culture, MCF-7 cytotoxicity assays (MTT, Trypan blue, hemocytometer)`
        },
        {
            tags: ['conference', 'poster', 'talk', 'presentation', 'iscb', 'fopcu', 'ami', 'member', 'slide', 'deck', 'crispr', 'restriction'],
            answer: `**Presentations & Slides:**\n• Poster at **ISCB 2021** (Colorado, USA) — COCTAIL COVID-19 literature hub\n• Oral talk at **ISC-FOPCU 2018** (Cairo, Egypt) — AMR genes database\n• Member of **Applied Microbiology International (AMI)**\n• Selected slide decks: *The Resistance Paradox* (23 slides), *Restriction Enzymes* (7 slides), and *CRISPR-Cas9* (36 slides) on \`slides.html\`.`
        },
        {
            tags: ['contact', 'email', 'reach', 'collaborate', 'linkedin', 'github', 'twitter', 'x', 'hire', 'phd'],
            answer: `**Contact & Profiles:**\n• **Email:** mahmoudfm.faheem@gmail.com\n• **GitHub:** https://github.com/MahmoudFaheem\n• **Resistome-Lab:** https://github.com/Resistome-lab\n• **LinkedIn:** https://linkedin.com/in/mahmoudfaheem\n• **X:** https://twitter.com/faheemmfm`
        }
    ];

    const QUICK_QUESTIONS = [
        'Who is Mahmoud?',
        'Education',
        'Projects & AMR',
        'Technical Skills',
        'Contact'
    ];

    function findAnswer(query) {
        const q = query.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ');
        const words = q.split(/\s+/).filter(Boolean);
        let best = null;
        let bestScore = 0;

        for (const item of KNOWLEDGE) {
            let score = 0;
            for (const tag of item.tags) {
                if (q.includes(tag)) score += tag.includes(' ') ? 3 : 2;
                else if (words.some(w => w.length >= 3 && tag.includes(w))) score += 1;
            }
            if (score > bestScore) {
                bestScore = score;
                best = item;
            }
        }

        if (best && bestScore > 0) return best.answer;
        return `I can answer questions about Mahmoud's **education**, **experience**, **AMR / B-LAC database**, **COCTAIL**, **Resistome-Lab**, **skills**, **conferences**, or **contact info**. Try one of the quick buttons below, or email **mahmoudfm.faheem@gmail.com**.`;
    }

    function formatText(text) {
        return text
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code style="background:rgba(255,255,255,0.12);padding:1px 4px;border-radius:4px;">$1</code>')
            .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:#e4e6ff;text-decoration:underline;">$1</a>')
            .replace(/\n/g, '<br>');
    }

    const style = document.createElement('style');
    style.textContent = `
        #mf-chat-toggle {
            position: fixed; right: 20px; bottom: 20px; z-index: 9999;
            padding: 12px 18px; border-radius: 9999px;
            background: #e4e6ff; color: #050505; border: none;
            font: 700 12px/1 'Inter', system-ui, sans-serif;
            letter-spacing: 0.14em; text-transform: uppercase;
            box-shadow: 0 10px 28px rgba(0,0,0,0.45); cursor: pointer;
            transition: transform 0.2s ease, opacity 0.2s ease;
        }
        #mf-chat-toggle:hover { transform: translateY(-2px); }
        #mf-chat-panel {
            position: fixed; right: 20px; bottom: 74px; z-index: 9999;
            width: min(360px, calc(100vw - 24px));
            height: min(500px, calc(100dvh - 104px));
            display: none; flex-direction: column; overflow: hidden;
            background: #0d0e12; color: #fff;
            border: 1px solid rgba(255,255,255,0.16); border-radius: 20px;
            box-shadow: 0 20px 50px rgba(0,0,0,0.65);
            font-family: 'Inter', system-ui, sans-serif;
        }
        #mf-chat-panel.open { display: flex; }
        .mf-chat-head {
            padding: 14px 16px; border-bottom: 1px solid rgba(255,255,255,0.12);
            display: flex; align-items: center; justify-content: space-between;
            font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
        }
        .mf-chat-close {
            background: transparent; border: none; color: rgba(255,255,255,0.7);
            font-size: 18px; cursor: pointer; line-height: 1; padding: 2px 6px;
        }
        .mf-chat-body {
            flex: 1; overflow-y: auto; padding: 14px;
            display: flex; flex-direction: column; gap: 10px; font-size: 13px; line-height: 1.5;
        }
        .mf-msg {
            max-width: 88%; padding: 10px 12px; border-radius: 14px; word-wrap: break-word;
        }
        .mf-msg.bot { background: rgba(255,255,255,0.08); align-self: flex-start; border-bottom-left-radius: 4px; }
        .mf-msg.user { background: #e4e6ff; color: #050505; align-self: flex-end; border-bottom-right-radius: 4px; font-weight: 500; }
        .mf-chips {
            padding: 8px 12px; display: flex; gap: 6px; overflow-x: auto;
            border-top: 1px solid rgba(255,255,255,0.08); scrollbar-width: none;
        }
        .mf-chips::-webkit-scrollbar { display: none; }
        .mf-chip {
            flex: 0 0 auto; padding: 6px 10px; border-radius: 9999px;
            background: rgba(255,255,255,0.08); color: #e4e6ff;
            border: 1px solid rgba(228,230,255,0.25);
            font-size: 11px; cursor: pointer; white-space: nowrap;
        }
        .mf-chip:hover { background: rgba(228,230,255,0.18); }
        .mf-chat-form {
            display: flex; gap: 8px; padding: 10px 12px;
            border-top: 1px solid rgba(255,255,255,0.12);
        }
        .mf-chat-input {
            flex: 1; background: rgba(255,255,255,0.08); color: #fff;
            border: 1px solid rgba(255,255,255,0.18); border-radius: 9999px;
            padding: 9px 14px; font-size: 13px; outline: none;
        }
        .mf-chat-send {
            background: #e4e6ff; color: #050505; border: none;
            border-radius: 9999px; padding: 0 14px;
            font-size: 12px; font-weight: 700; cursor: pointer;
        }
    `;
    document.head.appendChild(style);

    const toggle = document.createElement('button');
    toggle.id = 'mf-chat-toggle';
    toggle.type = 'button';
    toggle.textContent = 'Ask AI';

    const panel = document.createElement('div');
    panel.id = 'mf-chat-panel';
    panel.innerHTML = `
        <div class="mf-chat-head">
            <span>Ask About Mahmoud</span>
            <button type="button" class="mf-chat-close" aria-label="Close chat">&times;</button>
        </div>
        <div class="mf-chat-body" id="mfChatBody"></div>
        <div class="mf-chips" id="mfChatChips"></div>
        <form class="mf-chat-form" id="mfChatForm">
            <input type="text" class="mf-chat-input" id="mfChatInput" placeholder="Ask about research, skills, CV..." autocomplete="off">
            <button type="submit" class="mf-chat-send">Send</button>
        </form>
    `;

    document.body.appendChild(toggle);
    document.body.appendChild(panel);

    const bodyEl = panel.querySelector('#mfChatBody');
    const chipsEl = panel.querySelector('#mfChatChips');
    const formEl = panel.querySelector('#mfChatForm');
    const inputEl = panel.querySelector('#mfChatInput');

    function addMsg(text, sender) {
        const div = document.createElement('div');
        div.className = `mf-msg ${sender}`;
        div.innerHTML = sender === 'bot' ? formatText(text) : formatText(text);
        bodyEl.appendChild(div);
        bodyEl.scrollTop = bodyEl.scrollHeight;
    }

    function handleQuery(q) {
        const trimmed = q.trim();
        if (!trimmed) return;
        addMsg(trimmed, 'user');
        setTimeout(() => addMsg(findAnswer(trimmed), 'bot'), 180);
    }

    QUICK_QUESTIONS.forEach(q => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mf-chip';
        btn.textContent = q;
        btn.addEventListener('click', () => handleQuery(q));
        chipsEl.appendChild(btn);
    });

    addMsg(`Hi! Ask me anything about Mahmoud Faheem's research, AMR databases, education, skills, or contact details.`, 'bot');

    toggle.addEventListener('click', () => {
        panel.classList.toggle('open');
        if (panel.classList.contains('open')) inputEl.focus();
    });
    panel.querySelector('.mf-chat-close').addEventListener('click', () => panel.classList.remove('open'));
    formEl.addEventListener('submit', (e) => {
        e.preventDefault();
        handleQuery(inputEl.value);
        inputEl.value = '';
    });
})();