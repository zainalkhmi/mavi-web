import { BootcampProgram, LogicQuestion, StudentProfile } from '../types';

export const MIKADATA_BOOTCAMPS: BootcampProgram[] = [
  {
    id: 'ai-manufacture',
    title: 'AI Engineering for Manufacturing & Industrial IoT',
    category: 'data-ai',
    tagline: 'Implementasikan Predictive Maintenance, Vision Quality Control, dan Smart Factory Analytics untuk efisiensi produksi manufaktur.',
    durationWeeks: 14,
    studyMode: 'Online Live',
    scheduleType: 'Full-time / Corporate',
    level: 'Praktisi / Enterprise',
    priceCash: 25000000,
    priceInstallmentMonth: 2200000,
    isaEligible: true,
    nextBatchDate: '15 Agustus 2026',
    nextBatchNumber: 32,
    averageStartingSalary: 'Rp 14.000.000 - Rp 22.000.000 / bulan',
    rating: 4.95,
    alumniCount: 1850,
    techStack: ['Python', 'OpenCV', 'YOLOv9', 'TensorFlow Industrial', 'MQTT/IoT', 'Scikit-Learn', 'TimescaleDB', 'Streamlit'],
    description: 'Program akselerasi AI khusus industri manufaktur. Membekali talenta dan tim teknik untuk mengotomatisasi inspeksi cacat produksi (Defect Detection), memprediksi kerusakkan mesin pabrik, serta integrasi Sensor IoT.',
    outcomes: [
      'Membangun Sistem Computer Vision untuk Deteksi Cacat Kualitas (QC) Real-time',
      'Model Predictive Maintenance menggunakan Anomaly Detection & Time-Series Sensor',
      'Arsitektur Edge AI Deployment di Server Pabrik & Industrial PCs',
      'Integrasi Data IoT Sensor Pabrik dengan Dashboard Monitoring C-Level',
      'Efisiensi OEE (Overall Equipment Effectiveness) hingga +30%'
    ],
    curriculumPhases: [
      {
        phase: 'Phase 1 (3 Minggu)',
        duration: '3 Minggu',
        title: 'Industrial Data Pipelines & Time-Series Analytics',
        topics: ['Data Acquisition dari Sensor SCADA/PLC', 'Time-Series Processing (Pandas & TimescaleDB)', 'Data Preprocessing & Noise Reduction']
      },
      {
        phase: 'Phase 2 (4 Minggu)',
        duration: '4 Minggu',
        title: 'Predictive Maintenance & Anomaly Detection',
        topics: ['Vibration & Temperature Feature Engineering', 'Supervised & Unsupervised Anomaly Detection', 'Remaining Useful Life (RUL) Prediction']
      },
      {
        phase: 'Phase 3 (4 Minggu)',
        duration: '4 Minggu',
        title: 'Computer Vision for Manufacturing Quality Control',
        topics: ['Camera Setup & Image Dataset Annotation', 'YOLOv9 & Custom Defect Inspection Models', 'Edge AI Deployment dengan TensorRT/ONNX']
      },
      {
        phase: 'Phase 4 (3 Minggu)',
        duration: '3 Minggu',
        title: 'Industrial Capstone & Plant Integration',
        topics: ['Integrasi Dashboard Streamlit/Grafana', 'PLC/MQTT Trigger Alert System', 'C-Level Business ROI Presentation']
      }
    ]
  },
  {
    id: 'ai-banking',
    title: 'AI Engineering for Banking & Financial Services',
    category: 'data-ai',
    tagline: 'Kuasai Deteksi Fraud Real-time, Credit Risk Scoring, dan Enterprise Customer Intelligence untuk perbankan digital.',
    durationWeeks: 14,
    studyMode: 'Online Live',
    scheduleType: 'Full-time / Corporate',
    level: 'Praktisi / Enterprise',
    priceCash: 26000000,
    priceInstallmentMonth: 2300000,
    isaEligible: true,
    nextBatchDate: '22 Agustus 2026',
    nextBatchNumber: 28,
    averageStartingSalary: 'Rp 15.000.000 - Rp 25.000.000 / bulan',
    rating: 4.92,
    alumniCount: 2100,
    techStack: ['Python', 'XGBoost', 'LightGBM', 'PySpark', 'FastAPI', 'Docker', 'PostgreSQL', 'LangChain'],
    description: 'Dirancang bersama praktisi Senior AI Perbankan. Menguasai arsitektur Machine Learning aman berstandar regulasi OJK/BI untuk pendeteksian transaksi mencurigakan, asesmen kredit otomatis, dan KYC berbasis AI.',
    outcomes: [
      'Model Real-time Fraud Detection pada Transaksi Perbankan & e-Wallet',
      'Automated Credit Scoring System dengan Alternative Data & Explainable AI (SHAP)',
      'Algoritma Customer Churn & Personalization Marketing Finansial',
      'Secure Model API Deployment dengan Latensi Rendah (<50ms)',
      'Kepatuhan Regulasi Governance & Model Audit Risk'
    ],
    curriculumPhases: [
      {
        phase: 'Phase 1 (3 Minggu)',
        duration: '3 Minggu',
        title: 'Banking Data Pipelines & PySpark Big Data',
        topics: ['Prapemrosesan Data Transaksi Perbankan', 'Handling Class Imbalance (SMOTE/ADASYN)', 'Big Data Processing dengan PySpark']
      },
      {
        phase: 'Phase 2 (4 Minggu)',
        duration: '4 Minggu',
        title: 'Real-Time Fraud Detection & Credit Risk Modeling',
        topics: ['Gradient Boosting (XGBoost/LightGBM)', 'Graph Neural Networks untuk Financial Crime Ring', 'Explainable AI (SHAP/LIME) untuk Audit OJK']
      },
      {
        phase: 'Phase 3 (4 Minggu)',
        duration: '4 Minggu',
        title: 'NLP & Agentic AI for Banking Operations',
        topics: ['Automated Document Processing (KTP/NPWP/Rekening)', 'Conversational Banking AI Assistant', 'Secure RAG pada Policy Banking']
      },
      {
        phase: 'Phase 4 (3 Minggu)',
        duration: '3 Minggu',
        title: 'Banking Capstone & High-Throughput API Deployment',
        topics: ['Sub-100ms Inference Pipeline dengan FastAPI & Redis', 'Stress Testing & Model Drift Monitoring', 'Presentasi Solusi ke Executive Banking']
      }
    ]
  },
  {
    id: 'ai-office-automation',
    title: 'AI & Enterprise Office Automation Specialist',
    category: 'data-ai',
    tagline: 'Otomatisasikan alur kerja perkantoran, analisis dokumen legal/keuangan, dan produktivitas karyawan dengan Agentic AI.',
    durationWeeks: 10,
    studyMode: 'Online Live',
    scheduleType: 'Part-time / Corporate',
    level: 'Menengah',
    priceCash: 18000000,
    priceInstallmentMonth: 1600000,
    isaEligible: true,
    nextBatchDate: '1 September 2026',
    nextBatchNumber: 19,
    averageStartingSalary: 'Rp 12.000.000 - Rp 18.000.000 / bulan',
    rating: 4.88,
    alumniCount: 1600,
    techStack: ['Python', 'LangChain', 'LlamaIndex', 'OpenAI/Gemini APIs', 'n8n/Zapier', 'PostgreSQL', 'Streamlit'],
    description: 'Transformasi operasional kantor Anda dari manual menjadi terotomatisasi AI. Pelajari ekstraksi data dari ribuan dokumen PDF/Excel, AI copilot internal perusahaan, dan bot agen kantor mandiri.',
    outcomes: [
      'Membangun Enterprise RAG System pada Ribuan Dokumen SOP & Kontrak Perusahaan',
      'Otomatisasi Ekstraksi Data Laporan Keuangan, Invoice & Form Perkantoran',
      'Membuat Agentic Workflow untuk Asisten Eksekutif & Email Automation',
      'Integrasi AI Agent dengan ERP, CRM, Slack, WhatsApp & Microsoft Office',
      'Penghematan Jam Kerja Manual Karyawan Kantor hingga 60%'
    ],
    curriculumPhases: [
      {
        phase: 'Phase 1 (3 Minggu)',
        duration: '3 Minggu',
        title: 'LLM Fundamentals & Advanced Prompt Engineering',
        topics: ['Arsitektur Transformer & LLM Enterprise', 'System Prompting & Structured Outputs (JSON)', 'Multimodal AI (Vision + Text)']
      },
      {
        phase: 'Phase 2 (4 Minggu)',
        duration: '4 Minggu',
        title: 'Document AI & Enterprise Knowledge RAG',
        topics: ['OCR & Document Parsing (Unstructured/PDF/Excel)', 'Vector Databases (Chroma/Pinecone/PGVector)', 'Hybrid Search & Re-ranking Strategies']
      },
      {
        phase: 'Phase 3 (3 Minggu)',
        duration: '3 Minggu',
        title: 'Autonomous Office Agents & Enterprise Integration',
        topics: ['Agent Tool Calling & Custom Python Actions', 'Integrasi API dengan ERP/CRM & Office Tools', 'Security, Data Privacy & Deployment Internal']
      }
    ]
  },
  {
    id: 'ai-generative-agent',
    title: 'Generative AI & Agentic AI Systems Engineer',
    category: 'data-ai',
    tagline: 'Bangun sistem agen AI otonom, Multi-Agent Swarms, dan arsitektur LLM tingkat lanjut untuk produk skala enterprise.',
    durationWeeks: 12,
    studyMode: 'Online Live',
    scheduleType: 'Full-time',
    level: 'Lanjutan',
    priceCash: 24000000,
    priceInstallmentMonth: 2100000,
    isaEligible: true,
    nextBatchDate: '10 Agustus 2026',
    nextBatchNumber: 15,
    averageStartingSalary: 'Rp 16.000.000 - Rp 28.000.000 / bulan',
    rating: 4.96,
    alumniCount: 1200,
    techStack: ['Python', 'LangGraph', 'AutoGen', 'CrewAI', 'vLLM', 'FastAPI', 'ChromaDB', 'Gemini 2.5/3.6'],
    description: 'Spesialisasi arsitektur agen AI mandiri yang mampu berpikir, mengeksekusi perintah multi-langkah, dan memecahkan masalah kompleks di industri tanpa campur tangan manusia.',
    outcomes: [
      'Merancang Multi-Agent Swarm (CrewAI & LangGraph) untuk Solusi Bisnis Complex',
      'Fine-tuning Model Open-Source (Llama 3 / Mistral) untuk Domain Spesifik',
      'Arsitektur Model Guardrails, Content Safety & Cost Optimization',
      'Sub-second Vector Search & Enterprise Memory Persistence',
      'Deployment Agentic AI Microservices dengan Docker & Kubernetes'
    ],
    curriculumPhases: [
      {
        phase: 'Phase 1 (3 Minggu)',
        duration: '3 Minggu',
        title: 'Deep Dive Vector Search & Hybrid RAG',
        topics: ['Semantic Search & Embedding Models', 'Advanced Chunking & Context Retrieval', 'Evaluation RAG (Ragas Metric)']
      },
      {
        phase: 'Phase 2 (4 Minggu)',
        duration: '4 Minggu',
        title: 'Agentic Frameworks: LangGraph & CrewAI',
        topics: ['Stateful Graphs & Human-in-the-loop Validation', 'Multi-agent Collaboration Patterns', 'Tool Execution & Sandbox Environment']
      },
      {
        phase: 'Phase 3 (5 Minggu)',
        duration: '5 Minggu',
        title: 'Enterprise Deployment & Fine-Tuning',
        topics: ['PEFT / LoRA Fine-Tuning Llama Models', 'Self-hosted vLLM Server Acceleration', 'Production Capstone Project & Benchmark']
      }
    ]
  }
];

export const HIRING_PARTNERS = [
  { name: 'PT Astra International (Manufaktur)', logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&q=80' },
  { name: 'Bank BCA Tech', logo: 'https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?auto=format&fit=crop&w=120&q=80' },
  { name: 'PT Toyota Motor Mfg', logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=120&q=80' },
  { name: 'Bank Mandiri Digital', logo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=120&q=80' },
  { name: 'PT Indofood Sukses Makmur', logo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=120&q=80' },
  { name: 'Bank BRI Digital', logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=120&q=80' },
  { name: 'Unilever Indonesia', logo: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=120&q=80' },
  { name: 'Kalbe Farma', logo: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=120&q=80' }
];

export const LOGIC_QUIZ_QUESTIONS: LogicQuestion[] = [
  {
    id: 1,
    question: 'Sebuah pabrik manufaktur mengalami kecacatan produk sebesar 8% setiap hari. Dengan mengimplementasikan Computer Vision AI, tingkat akurasi deteksi cacat menjadi 98%. Jika dalam sehari terdapat 10.000 produk diproduksi, berapa estimasi produk cacat yang berhasil terdeteksi sebelum terkirim ke konsumen?',
    options: ['784 produk', '800 produk', '980 produk', '100 produk'],
    correctAnswer: 0, // 800 * 0.98 = 784
    explanation: 'Total produk cacat = 8% x 10.000 = 800 produk. Akurasi deteksi AI 98% x 800 = 784 produk cacat terdeteksi dengan tepat.'
  },
  {
    id: 2,
    question: 'Sistem Fraud Detection Perbankan menerima 500.000 transaksi per detik. Model AI memerlukan waktu inferensi maksimum 50 milidetik per request. Konsep arsitektur mana yang paling tepat untuk menangani throughput tinggi tersebut?',
    options: ['Batch Offline Processing Setiap Malam', 'Sub-second API Deployment dengan Caching Redis & Microservices', 'Manual Review oleh Staff Teller', 'Pengiriman Email Notifikasi Terpisah'],
    correctAnswer: 1,
    explanation: 'Arsitektur API microservices berlatensi rendah dengan caching in-memory Redis paling tepat untuk memproses transaksi finansial real-time.'
  },
  {
    id: 3,
    question: 'Dalam otomatisasi dokumen kantor (Office AI), teknik manakah yang paling efektif untuk mencari jawaban akurat dari ribuan dokumen PDF SOP perusahaan tanpa batasan token LLM?',
    options: ['Memasukkan seluruh file PDF sekaligus ke dalam satu prompt', 'Retrieval-Augmented Generation (RAG) dengan Vector Database', 'Menerjemahkan dokumen secara manual', 'Mengubah file PDF menjadi file suara'],
    correctAnswer: 1,
    explanation: 'RAG dengan Vector Database menyimpan potongan teks dalam bentuk embedding vektor sehingga pencarian dokumen relevan sangat presisi dan efisien.'
  }
];

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  studentId: 'MIKA-AI-2026-88021',
  name: 'Budi Santoso, S.T.',
  email: 'budi.santoso@manufacture-corp.co.id',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  enrolledBootcamp: 'AI Engineering for Manufacturing & Industrial IoT',
  batch: 'Batch 32 - Corporate & Executive',
  startDate: '15 Juli 2026',
  currentPhase: 2,
  totalProgressPercent: 72,
  attendancePercent: 99,
  streakDays: 18,
  totalPoints: 1420,
  avgAssignmentScore: 96.2,
  mentor: {
    name: 'Siti Aminah, M.T.',
    role: 'Lead AI Instructor & Ex-Senior AI Engineer Perbankan/Manufaktur',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    email: 'siti.aminah@mikadata.com'
  },
  modules: [
    {
      id: 'mod-0',
      phase: 1,
      phaseName: 'Phase 1: Industrial Data Pipelines',
      title: 'Pemrosesan Data Sensor SCADA & Time-Series Analytics',
      description: 'Penguasaan ekstraksi data IoT manufaktur, TimescaleDB, dan penanganan noise sensor pabrik.',
      lessonsCount: 8,
      completedLessons: 8,
      isLocked: false,
      estimatedHours: 25,
      lessons: [
        { id: 'l1', title: 'SCADA & PLC Data Extraction Patterns', type: 'reading', duration: '30 menit', completed: true },
        { id: 'l2', title: 'Time-Series Data Wrangling dengan Pandas', type: 'video', duration: '45 menit', completed: true },
        { id: 'l3', title: 'Handling Noise & Outliers Sensor Pabrik', type: 'coding', duration: '90 menit', completed: true },
        { id: 'l4', title: 'Quiz Phase 1 Sensor Data Master', type: 'quiz', duration: '30 menit', completed: true }
      ]
    },
    {
      id: 'mod-1',
      phase: 2,
      phaseName: 'Phase 2: Predictive Maintenance',
      title: 'Model Anomaly Detection & RUL Prediction',
      description: 'Membangun algoritma AI untuk memprediksi kerusakan mesin sebelum downtime terjadi.',
      lessonsCount: 12,
      completedLessons: 12,
      isLocked: false,
      estimatedHours: 40,
      lessons: [
        { id: 'l5', title: 'Vibration & Temperature Feature Engineering', type: 'reading', duration: '40 menit', completed: true },
        { id: 'l6', title: 'Unsupervised Anomaly Detection (Isolation Forest/Autoencoders)', type: 'video', duration: '60 menit', completed: true },
        { id: 'l7', title: 'Remaining Useful Life (RUL) Regression Modeling', type: 'coding', duration: '120 menit', completed: true },
        { id: 'l8', title: 'Evaluasi Model AI & Integrasi Alert Telegram/MQTT', type: 'coding', duration: '90 menit', completed: true }
      ]
    },
    {
      id: 'mod-2',
      phase: 3,
      phaseName: 'Phase 3: Computer Vision QC',
      title: 'Deteksi Cacat Produksi (Defect Inspection) dengan Vision AI',
      description: 'Implementasi YOLOv9 dan Edge AI untuk Quality Control otomatis pada lini perakitan pabrik.',
      lessonsCount: 10,
      completedLessons: 6,
      isLocked: false,
      estimatedHours: 35,
      lessons: [
        { id: 'l9', title: 'Industrial Camera Setup & Dataset Annotation Method', type: 'reading', duration: '45 menit', completed: true },
        { id: 'l10', title: 'Fine-tuning YOLOv9 untuk Surface Defect Detection', type: 'video', duration: '50 menit', completed: true },
        { id: 'l11', title: 'Edge AI Deployment TensorRT pada NVIDIA Jetson', type: 'coding', duration: '90 menit', completed: true },
        { id: 'l12', title: 'Tugas Akhir Phase 3: Real-Time QC Inspection Pipeline', type: 'coding', duration: '180 menit', completed: false }
      ]
    },
    {
      id: 'mod-3',
      phase: 4,
      phaseName: 'Phase 4: Plant Integration',
      title: 'Dashboard Executif C-Level & Plant Deployment',
      description: 'Integrasi sistem AI ke dashboard C-level Streamlit/Grafana dan perhitungan ROI efisiensi pabrik.',
      lessonsCount: 10,
      completedLessons: 0,
      isLocked: true,
      estimatedHours: 60,
      lessons: [
        { id: 'l13', title: 'OEE Metrics & Executive ROI Dashboarding', type: 'reading', duration: '60 menit', completed: false },
        { id: 'l14', title: 'Docker Containerization & High Availability Plant Setup', type: 'video', duration: '90 menit', completed: false },
        { id: 'l15', title: 'Presentasi Proyek Akhir di Hadapan C-Level Executive', type: 'coding', duration: '120 menit', completed: false }
      ]
    }
  ],
  exercises: [
    {
      id: 'ex-1',
      title: 'Kalkulator Efisiensi OEE (Overall Equipment Effectiveness)',
      difficulty: 'Mudah',
      description: 'Buat fungsi `hitungOEE(availability, performance, quality)` yang mengembalikan nilai OEE dalam persen. Jika nilai OEE >= 85%, kembalikan status "World Class".',
      initialCode: `function hitungOEE(availability, performance, quality) {\n  let oee = (availability / 100) * (performance / 100) * (quality / 100) * 100;\n  let status = oee >= 85 ? "World Class" : "Needs Improvement";\n  return { oee: Math.round(oee), status: status };\n}\n\nconsole.log(hitungOEE(90, 95, 99));`,
      testCases: [
        { input: 'hitungOEE(90, 95, 99).oee', expectedOutput: '85', description: 'Perhitungan OEE 85%' },
        { input: 'hitungOEE(90, 95, 99).status', expectedOutput: '"World Class"', description: 'Status World Class' }
      ]
    },
    {
      id: 'ex-2',
      title: 'Filter Alert Mesin Berisiko Tinggi',
      difficulty: 'Sedang',
      description: 'Buat fungsi `filterRisikoMesin(dataSensor, maxSuhu)` yang menyaring mesin dengan suhu di atas batas aman.',
      initialCode: `function filterRisikoMesin(dataSensor, maxSuhu) {\n  return dataSensor\n    .filter(m => m.suhu > maxSuhu)\n    .map(m => m.namaMesin);\n}\n\nconst sensor = [\n  { namaMesin: "Press Machine 01", suhu: 88 },\n  { namaMesin: "Conveyor Belt B", suhu: 65 },\n  { namaMesin: "CNC Router 03", suhu: 92 }\n];\nconsole.log(filterRisikoMesin(sensor, 80));`,
      testCases: [
        { input: 'filterRisikoMesin([{namaMesin:"M1",suhu:90},{namaMesin:"M2",suhu:70}], 80)', expectedOutput: '["M1"]', description: 'Menyaring suhu > 80' }
      ]
    }
  ],
  upcomingEvents: [
    {
      id: 'ev-1',
      title: 'Live Executive Session: Visual QC AI Deployment di Lini Produksi',
      date: 'Besok, 2 Agustus 2026',
      time: '19:00 - 21:00 WIB',
      type: 'live-class',
      mentorName: 'Siti Aminah, M.T.',
      link: 'https://zoom.us/j/mikadata-ai-live'
    },
    {
      id: 'ev-2',
      title: '1-on-1 Mentoring: Review Arsitektur Model AI Manufaktur',
      date: 'Rabu, 5 Agustus 2026',
      time: '14:00 - 14:45 WIB',
      type: '1on1-mentoring',
      mentorName: 'Rian Hidayat (Lead AI Instructor)',
      link: 'https://meet.google.com/mikadata-ai-mentoring'
    },
    {
      id: 'ev-3',
      title: 'C-Level AI Roundtable: Mengukur ROI Otomasi AI Perbankan & Pabrik',
      date: 'Sabtu, 8 Agustus 2026',
      time: '10:00 - 12:00 WIB',
      type: 'career-talk',
      mentorName: 'Andi Pratama (Enterprise Director MIKADATA)',
      link: 'https://zoom.us/j/mikadata-c-level'
    }
  ],
  careerPrep: {
    resumeScore: 94,
    githubPortfolioUrl: 'https://github.com/budisantoso-ai-manufacturing',
    mockInterviewCompleted: true,
    applicationsCount: 4,
    partnerJobMatches: [
      {
        id: 'job-1',
        company: 'PT Astra International (Manufaktur)',
        logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&q=80',
        role: 'Senior AI Engineer - Industrial IoT & Computer Vision',
        location: 'Kawasan Industri Cikarang (Onsite)',
        salaryRange: 'Rp 18.000.000 - Rp 25.000.000',
        matchPercentage: 98
      },
      {
        id: 'job-2',
        company: 'Bank BCA Tech',
        logo: 'https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?auto=format&fit=crop&w=120&q=80',
        role: 'AI & Fraud Analytics Specialist',
        location: 'BSD City Tangerang (Hybrid)',
        salaryRange: 'Rp 17.000.000 - Rp 22.000.000',
        matchPercentage: 94
      },
      {
        id: 'job-3',
        company: 'PT Toyota Motor Manufacturing',
        logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=120&q=80',
        role: 'Smart Factory AI Solutions Lead',
        location: 'Karawang (Onsite)',
        salaryRange: 'Rp 20.000.000 - Rp 28.000.000',
        matchPercentage: 91
      }
    ]
  }
};

export const HACKTIV8_BOOTCAMPS = MIKADATA_BOOTCAMPS;
