import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { MIKADATA_BOOTCAMPS, INITIAL_STUDENT_PROFILE, LOGIC_QUIZ_QUESTIONS } from './src/data/bootcamps.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory registrations store for session persistence
  const registrationsStore: any[] = [];
  let studentProfileState = { ...INITIAL_STUDENT_PROFILE };

  // Initialize Gemini AI Client lazily/safely
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  };

  // --- API ROUTES ---

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Get list of bootcamps
  app.get('/api/bootcamps', (_req, res) => {
    res.json({ success: true, data: MIKADATA_BOOTCAMPS });
  });

  // Get logic quiz questions for registration test
  app.get('/api/quiz-questions', (_req, res) => {
    // Return questions without revealing correct answer directly to client
    const safeQuestions = LOGIC_QUIZ_QUESTIONS.map(q => ({
      id: q.id,
      question: q.question,
      codeSnippet: q.codeSnippet,
      options: q.options
    }));
    res.json({ success: true, data: safeQuestions });
  });

  // Evaluate logic quiz
  app.post('/api/evaluate-quiz', (req, res) => {
    const { answers } = req.body; // { [questionId]: optionIndex }
    if (!answers) {
      res.status(400).json({ success: false, message: 'Jawaban quiz diperlukan' });
      return;
    }

    let score = 0;
    const total = LOGIC_QUIZ_QUESTIONS.length;
    const details: any[] = [];

    LOGIC_QUIZ_QUESTIONS.forEach(q => {
      const selected = answers[q.id];
      const isCorrect = selected === q.correctAnswer;
      if (isCorrect) score += 1;
      details.push({
        questionId: q.id,
        isCorrect,
        explanation: q.explanation
      });
    });

    const percentage = Math.round((score / total) * 100);
    res.json({
      success: true,
      score,
      total,
      percentage,
      passed: percentage >= 60,
      recommendation: percentage >= 60 
        ? 'Selamat! Hasil tes logika kamu sangat baik dan siap masuk kelas Immersive.' 
        : 'Hasil tes lumayan baik! Kami merekomendasikan mengambil modul latihan Phase 0 sebelum kelas dimulai.',
      details
    });
  });

  // Process bootcamp registration
  app.post('/api/register', (req, res) => {
    const formData = req.body;
    if (!formData.fullName || !formData.email || !formData.phone || !formData.programId) {
      res.status(400).json({ success: false, message: 'Mohon lengkapi formulir pendaftaran.' });
      return;
    }

    const regId = `H8-REG-${Date.now().toString().slice(-6)}`;
    const newReg = {
      id: regId,
      ...formData,
      createdAt: new Date().toISOString(),
      status: 'VERIFIED'
    };

    registrationsStore.push(newReg);

    res.json({
      success: true,
      message: 'Pendaftaran bootcamp berhasil dikonfirmasi!',
      registrationNumber: regId,
      data: newReg
    });
  });

  // Get student progress profile
  app.get('/api/student/profile', (_req, res) => {
    res.json({ success: true, data: studentProfileState });
  });

  // Complete a lesson unit in student dashboard
  app.post('/api/student/complete-lesson', (req, res) => {
    const { lessonId, moduleId } = req.body;
    if (!lessonId || !moduleId) {
      res.status(400).json({ success: false, message: 'Data modul dan lesson tidak valid' });
      return;
    }

    studentProfileState.modules = studentProfileState.modules.map(mod => {
      if (mod.id === moduleId) {
        let completedCount = 0;
        const updatedLessons = mod.lessons.map(l => {
          if (l.id === lessonId) {
            return { ...l, completed: true };
          }
          if (l.completed) completedCount++;
          return l;
        });
        const finalCompleted = updatedLessons.filter(l => l.completed).length;
        return {
          ...mod,
          lessons: updatedLessons,
          completedLessons: finalCompleted
        };
      }
      return mod;
    });

    // Recalculate overall progress
    let totalLessons = 0;
    let totalCompleted = 0;
    studentProfileState.modules.forEach(m => {
      totalLessons += m.lessons.length;
      totalCompleted += m.completedLessons;
    });

    studentProfileState.totalProgressPercent = Math.round((totalCompleted / totalLessons) * 100);

    res.json({ success: true, data: studentProfileState });
  });

  // Code Playground Auto-Grader/Evaluator
  app.post('/api/student/run-code', (req, res) => {
    const { exerciseId, userCode } = req.body;
    const exercise = studentProfileState.exercises.find(e => e.id === exerciseId);

    if (!exercise) {
      res.status(404).json({ success: false, message: 'Latihan tidak ditemukan' });
      return;
    }

    try {
      // Basic execution simulation in sandbox context
      const logs: string[] = [];
      const testResults: { description: string; passed: boolean; output: string }[] = [];

      exercise.testCases.forEach(tc => {
        try {
          // Construct runner
          const fullScript = `${userCode}\n; return ${tc.input};`;
          const runFunc = new Function(fullScript);
          const result = runFunc();
          const strResult = typeof result === 'object' ? JSON.stringify(result) : String(result);
          const passed = strResult.replace(/\s+/g, '') === tc.expectedOutput.replace(/\s+/g, '');
          testResults.push({
            description: tc.description,
            passed,
            output: strResult
          });
        } catch (err: any) {
          testResults.push({
            description: tc.description,
            passed: false,
            output: err.message || 'Syntax Error'
          });
        }
      });

      const allPassed = testResults.every(t => t.passed);
      if (allPassed) {
        studentProfileState.totalPoints += 50;
      }

      res.json({
        success: true,
        allPassed,
        testResults,
        pointsEarned: allPassed ? 50 : 0
      });
    } catch (error: any) {
      res.json({
        success: false,
        error: error.message || 'Gagal mengeksekusi kode JavaScript.'
      });
    }
  });

  // AI Admissions & Career Advisor ("Aira") powered by Gemini API
  app.post('/api/ai/consult', async (req, res) => {
    try {
      const { prompt, conversationHistory, contextMode } = req.body;

      if (!prompt) {
        res.status(400).json({ success: false, message: 'Prompt tidak boleh kosong' });
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.json({
          success: true,
          response: 'Halo! Saya Aira, AI Career Advisor MIKADATA. Kunci API Gemini belum terdeteksi, namun kamu dapat berkonsultasi mengenai program bootcamp Fullstack JavaScript, Data Science, atau Pay After Placement (ISA) kapan saja!',
          groundingLinks: []
        });
        return;
      }

      const systemPrompt = `
Kamu adalah "Aira", AI Industry & Technical AI Engineering Advisor resmi dari MIKADATA Indonesia.
Tugas kamu adalah membantu calon peserta, praktisi, dan jajaran C-Level / Corporate Team dari industri Manufaktur, Perbankan, dan Otomasi Perkantoran dengan ramah, profesional, serta solutif dalam Bahasa Indonesia.

Informasi Utama MIKADATA AI & Workplace Efficiency Training:
- MIKADATA adalah akademi pelatihan terapan AI #1 untuk efisiensi kerja karyawan di Indonesia.
- Lead Trainer & Instruktur Utama:
  * HENDRO JULIANTO (IT Expert in AI & Digital Transformation, 20+ Tahun Praktisi IT Leadership, CTO di PT Solusi Pintar Tata Kelola Indonesia, Facilitator AI di PT BPR Mandiri Artha Abadi - Semarang, Sertifikasi AI Profesional oleh Google).
- Jalur Pelatihan Utama (100% Studi Kasus Real Enterprise):
  1. AI Engineering for Manufacturing & Industrial IoT (14 Minggu, Rp 25.000.000, Predictive Maintenance, Vision Quality Control, Sensor SCADA)
  2. AI Engineering for Banking & Financial Services (14 Minggu, Rp 26.000.000, Sub-100ms Real-Time Fraud AI, Credit Risk Scoring Explainable AI SHAP, Audit OJK)
  3. AI & Enterprise Office Automation Specialist (10 Minggu, Rp 18.000.000, Document RAG AI, Otomasi Invoice/Laporan, Agentic AI ERP/CRM)
  4. Generative AI & Agentic AI Systems Engineer (12 Minggu, Rp 24.000.000, Multi-agent Swarms, CrewAI, LangGraph)
- Metode & Skema:
  * Corporate Training / Upskilling Tim Internal (Custom Silabus Sesuai Arsitektur Perusahaan)
  * Income Share Agreement (ISA / Pay After Placement): Belajar $0 DP, angsur 15% gaji setelah bekerja sebagai AI Engineer min. Rp 7 Juta/bulan.
- Bantuan Teknis AI:
  * Kamu juga dapat membantu menjawab pertanyaan seputar Computer Vision, YOLO, Time-Series Anomaly Detection, Fraud Machine Learning, LangChain, RAG Vector Search, dan Agentic Workflows.

Instruksi Tanggapan:
- Berikan tanggapan yang lugas, terstruktur, berbasis analisis ROI & dampak bisnis industri.
- Jawab pertanyaan seputar implementasi AI di pabrik manufaktur, sistem bank, atau otomatisasi dokumen kantor.
`;

      const contentsPrompt = conversationHistory && Array.isArray(conversationHistory) && conversationHistory.length > 0
        ? [
            ...conversationHistory.map((m: any) => ({
              role: m.sender === 'user' ? 'user' : 'model',
              parts: [{ text: m.text }]
            })),
            { role: 'user', parts: [{ text: prompt }] }
          ]
        : prompt;

      const aiResponse = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: contentsPrompt,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7
        }
      });

      const responseText = aiResponse.text || 'Maaf, Aira sedang mengalami gangguan sejenak. Silakan coba kembali.';

      res.json({
        success: true,
        response: responseText
      });
    } catch (err: any) {
      console.error('Gemini API Error:', err);
      res.status(500).json({
        success: false,
        message: 'Gagal menghubungkan ke layanan AI Consultant: ' + (err.message || 'Error internal')
      });
    }
  });

  // Vite Middleware for Dev or Static file serving for Prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MIKADATA Portal Server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
