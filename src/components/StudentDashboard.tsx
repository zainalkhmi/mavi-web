import React, { useState, useEffect } from 'react';
import { StudentProfile, StudentModule, CodeExercise } from '../types';
import { 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  Flame, 
  Award, 
  Code2, 
  Calendar, 
  Briefcase, 
  Play, 
  Lock, 
  ChevronRight, 
  Check, 
  Terminal, 
  Send, 
  Bot, 
  Sparkles, 
  UserCheck, 
  Download, 
  ExternalLink,
  Zap,
  TrendingUp,
  Building2,
  Video,
  FileCode,
  X
} from 'lucide-react';

interface StudentDashboardProps {
  onOpenAiAdvisor: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onOpenAiAdvisor }) => {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'curriculum' | 'playground' | 'schedule' | 'career' | 'certificate'>('curriculum');
  
  // Playground State
  const [activeExerciseIndex, setActiveExerciseIndex] = useState<number>(0);
  const [userCode, setUserCode] = useState<string>('');
  const [isEvaluatingCode, setIsEvaluatingCode] = useState<boolean>(false);
  const [testResults, setTestResults] = useState<any[] | null>(null);
  const [codePassed, setCodePassed] = useState<boolean | null>(null);

  // Mentoring Booking Modal
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);

  // Job Application State
  const [appliedJobs, setAppliedJobs] = useState<{ [jobId: string]: boolean }>({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/student/profile');
      const data = await res.json();
      if (data.success) {
        setProfile(data.data);
        if (data.data.exercises && data.data.exercises.length > 0) {
          setUserCode(data.data.exercises[0].initialCode);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleLessonComplete = async (moduleId: string, lessonId: string) => {
    try {
      const res = await fetch('/api/student/complete-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ moduleId, lessonId })
      });
      const data = await res.json();
      if (data.success) {
        setProfile(data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRunCode = async () => {
    if (!profile) return;
    const currentEx = profile.exercises[activeExerciseIndex];
    setIsEvaluatingCode(true);
    setTestResults(null);

    try {
      const res = await fetch('/api/student/run-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exerciseId: currentEx.id,
          userCode
        })
      });

      const data = await res.json();
      if (data.success) {
        setTestResults(data.testResults);
        setCodePassed(data.allPassed);
        if (data.pointsEarned > 0) {
          setProfile(prev => prev ? { ...prev, totalPoints: prev.totalPoints + data.pointsEarned } : prev);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsEvaluatingCode(false);
    }
  };

  const handleApplyJob = (jobId: string) => {
    setAppliedJobs(prev => ({ ...prev, [jobId]: true }));
  };

  if (!profile) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-8">
        <div className="flex items-center space-x-3 text-red-600">
          <Zap className="w-6 h-6 animate-spin" />
          <span className="font-bold text-sm">Memuat Dashboard Progres Belajar Siswa...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-10 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Student Profile Header Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-100 pb-6">
            
            {/* Student Info */}
            <div className="flex items-center space-x-4">
              <img 
                src={profile.avatar} 
                alt={profile.name} 
                className="w-16 h-16 rounded-2xl object-cover border-2 border-red-600 shadow-sm"
              />
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-2xl font-black text-slate-900">{profile.name}</h1>
                  <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded font-mono">
                    SISWA AKTIF
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5 font-medium">
                  {profile.enrolledBootcamp} • <span className="text-red-600 font-bold">{profile.batch}</span>
                </p>
                <p className="text-[11px] text-slate-400 font-mono mt-1">ID Siswa: {profile.studentId}</p>
              </div>
            </div>

            {/* Quick Stats Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              
              <div className="bg-slate-50 px-4 py-3 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Progres Kelas</span>
                <span className="text-lg font-black text-slate-900 font-mono">{profile.totalProgressPercent}%</span>
              </div>

              <div className="bg-slate-50 px-4 py-3 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Kehadiran</span>
                <span className="text-lg font-black text-emerald-600 font-mono">{profile.attendancePercent}%</span>
              </div>

              <div className="bg-slate-50 px-4 py-3 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Streak Belajar</span>
                <span className="text-lg font-black text-amber-600 font-mono flex items-center justify-center space-x-1">
                  <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span>{profile.streakDays} Hari</span>
                </span>
              </div>

              <div className="bg-slate-50 px-4 py-3 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Rata-rata Nilai</span>
                <span className="text-lg font-black text-indigo-600 font-mono">{profile.avgAssignmentScore}</span>
              </div>

            </div>

          </div>

          {/* Progress Bar & Phase Info */}
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700">Total Progres Kurikulum Immersive:</span>
                <span className="font-bold text-red-600 font-mono">{profile.totalProgressPercent}% Selesai</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                <div 
                  className="bg-red-600 h-full transition-all duration-500"
                  style={{ width: `${profile.totalProgressPercent}%` }}
                ></div>
              </div>
            </div>

            <button
              onClick={onOpenAiAdvisor}
              className="px-4 py-2.5 rounded-lg font-bold text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 flex items-center space-x-2 shrink-0 transition-colors"
            >
              <Bot className="w-4 h-4 text-indigo-600" />
              <span>Tanya Aira AI (Mentor Bantuan)</span>
            </button>
          </div>

        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2">
          {[
            { id: 'curriculum', label: 'Kurikulum & Modul', icon: BookOpen },
            { id: 'playground', label: 'Code Playground', icon: Terminal },
            { id: 'schedule', label: 'Jadwal & Mentoring', icon: Calendar },
            { id: 'career', label: 'Hiring Partner & Karir', icon: Briefcase },
            { id: 'certificate', label: 'Sertifikat Official', icon: Award }
          ].map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`px-4 py-2.5 rounded-lg font-bold text-xs flex items-center space-x-2 transition-colors ${
                  activeTab === t.id
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: CURRICULUM MODULES */}
        {activeTab === 'curriculum' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Daftar Modul & Materi Pembelajaran</h3>
                <p className="text-xs text-slate-500">Klik tanda centang pada materi setelah selesai mempelajarinya.</p>
              </div>
            </div>

            <div className="space-y-6">
              {profile.modules.map((mod) => (
                <div 
                  key={mod.id}
                  className={`rounded-2xl border p-6 space-y-4 transition-all shadow-sm ${
                    mod.isLocked 
                      ? 'bg-slate-50 border-slate-200 opacity-60' 
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-bold font-mono px-2.5 py-1 rounded bg-red-50 text-red-600 border border-red-200">
                        {mod.phaseName}
                      </span>
                      <h4 className="text-base font-bold text-slate-900">{mod.title}</h4>
                    </div>

                    <div className="flex items-center space-x-3 text-xs">
                      <span className="text-slate-500 font-mono">
                        {mod.completedLessons} / {mod.lessons.length} Selesai
                      </span>
                      {mod.isLocked && (
                        <span className="flex items-center space-x-1 text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded font-bold">
                          <Lock className="w-3 h-3" />
                          <span>Terkunci</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{mod.description}</p>

                  {/* Lessons List */}
                  <div className="space-y-2 pt-2">
                    {mod.lessons.map((lesson) => (
                      <div 
                        key={lesson.id}
                        className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center space-x-3">
                          <button
                            disabled={mod.isLocked}
                            onClick={() => handleToggleLessonComplete(mod.id, lesson.id)}
                            className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                              lesson.completed 
                                ? 'bg-emerald-600 text-white font-bold' 
                                : 'bg-slate-200 hover:bg-slate-300 text-slate-600'
                            }`}
                          >
                            {lesson.completed && <Check className="w-4 h-4 stroke-[3]" />}
                          </button>

                          <div>
                            <span className={`font-medium ${lesson.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                              {lesson.title}
                            </span>
                            <div className="flex items-center space-x-2 text-[10px] text-slate-500 mt-0.5">
                              <span className="uppercase font-mono text-red-600 font-bold">{lesson.type}</span>
                              <span>•</span>
                              <span>{lesson.duration}</span>
                            </div>
                          </div>
                        </div>

                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          lesson.completed ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {lesson.completed ? 'SELESAI' : 'BELUM'}
                        </span>
                      </div>
                    ))}
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 2: CODE PLAYGROUND & EVALUATOR */}
        {activeTab === 'playground' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Interactive Code Playground & Auto-Grader</h3>
                <p className="text-xs text-slate-500">Tulis kode JavaScript dan jalankan uji otomatis terhadap test cases.</p>
              </div>

              {/* Exercise Selector */}
              <div className="flex space-x-2">
                {profile.exercises.map((ex, idx) => (
                  <button
                    key={ex.id}
                    onClick={() => {
                      setActiveExerciseIndex(idx);
                      setUserCode(ex.initialCode);
                      setTestResults(null);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                      activeExerciseIndex === idx
                        ? 'bg-red-600 border-red-600 text-white'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Latihan #{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Exercise Overview */}
            {profile.exercises[activeExerciseIndex] && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-slate-900">
                    {profile.exercises[activeExerciseIndex].title}
                  </h4>
                  <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded">
                    Tingkat: {profile.exercises[activeExerciseIndex].difficulty}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {profile.exercises[activeExerciseIndex].description}
                </p>
              </div>
            )}

            {/* Code Editor & Execution Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Code Area */}
              <div className="lg:col-span-7 bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden space-y-0 text-white">
                <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span className="flex items-center space-x-2">
                    <FileCode className="w-4 h-4 text-red-500" />
                    <span>solution.js</span>
                  </span>
                  <span>JavaScript ES6+</span>
                </div>

                <textarea
                  value={userCode}
                  onChange={(e) => setUserCode(e.target.value)}
                  rows={14}
                  className="w-full bg-slate-900 p-4 font-mono text-xs text-emerald-400 focus:outline-none resize-none leading-relaxed"
                />

                <div className="p-3 bg-slate-950 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={handleRunCode}
                    disabled={isEvaluatingCode}
                    className="px-6 py-2.5 rounded-xl font-bold text-xs bg-red-600 hover:bg-red-700 text-white flex items-center space-x-2 shadow-sm transition-colors"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>{isEvaluatingCode ? 'Memproses Test...' : 'Jalankan Kode & Evaluasi'}</span>
                  </button>
                </div>
              </div>

              {/* Evaluation Test Output */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-indigo-600" />
                  <span>Hasil Evaluasi Test Cases</span>
                </h4>

                {testResults === null ? (
                  <div className="p-8 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
                    Klik tombol "Jalankan Kode & Evaluasi" untuk melihat hasil kelulusan.
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className={`p-3 rounded-xl border text-xs font-bold flex items-center space-x-2 ${
                      codePassed ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'
                    }`}>
                      {codePassed ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <Zap className="w-5 h-5 text-rose-600" />}
                      <span>{codePassed ? 'SEMUA TEST CASE PASS! (+50 PTS)' : 'MASIH ADA TEST CASE YANG FAIL.'}</span>
                    </div>

                    <div className="space-y-2">
                      {testResults.map((tr, idx) => (
                        <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-800">{tr.description}</span>
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                              tr.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {tr.passed ? 'PASSED' : 'FAILED'}
                            </span>
                          </div>
                          <p className="text-[11px] font-mono text-slate-500">Output: {tr.output}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB 3: SCHEDULE & MENTORING */}
        {activeTab === 'schedule' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Jadwal Kelas Live & Mentoring 1-on-1</h3>
                <p className="text-xs text-slate-500">Ikuti kelas langsung dan atur sesi konsultasi privat dengan Lead Instructor.</p>
              </div>

              <button
                onClick={() => setBookingModalOpen(true)}
                className="px-4 py-2.5 rounded-xl font-bold text-xs bg-red-600 hover:bg-red-700 text-white flex items-center space-x-2 shadow-sm transition-colors"
              >
                <Video className="w-4 h-4" />
                <span>Booking Mentoring 1-on-1</span>
              </button>
            </div>

            {/* Mentor Info */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center space-x-4">
                <img src={profile.mentor.avatar} alt={profile.mentor.name} className="w-14 h-14 rounded-2xl object-cover border border-slate-200" />
                <div>
                  <span className="text-[10px] font-bold text-red-600 uppercase">Lead Instructor Kamu</span>
                  <h4 className="text-lg font-bold text-slate-900">{profile.mentor.name}</h4>
                  <p className="text-xs text-slate-500">{profile.mentor.role}</p>
                </div>
              </div>

              <button
                onClick={() => setBookingModalOpen(true)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors"
              >
                Jadwalkan Konsultasi Kode
              </button>
            </div>

            {/* Events List */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-800">Sesi Mendatang:</h4>
              {profile.upcomingEvents.map(ev => (
                <div key={ev.id} className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase bg-red-50 text-red-600 px-2 py-0.5 rounded border border-red-200">
                      {ev.type}
                    </span>
                    <h5 className="text-base font-bold text-slate-900">{ev.title}</h5>
                    <p className="text-xs text-slate-500">{ev.date} • {ev.time} bersama {ev.mentorName}</p>
                  </div>

                  <a 
                    href={ev.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center space-x-2 shrink-0 shadow-sm transition-colors"
                  >
                    <Video className="w-4 h-4" />
                    <span>Gabung Sesi Zoom</span>
                  </a>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 4: CAREER HUB & HIRING PARTNERS */}
        {activeTab === 'career' && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-slate-900">Career Incubation & Hiring Partner Match</h3>
              <p className="text-xs text-slate-500">Peluang kerja langsung dari 1,000+ mitra industri MIKADATA.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1 shadow-sm">
                <span className="text-xs text-slate-500 block font-semibold">Skor Resume & Portfolio</span>
                <span className="text-2xl font-black text-emerald-600 font-mono">{profile.careerPrep.resumeScore} / 100</span>
                <span className="text-[11px] text-slate-400 block">Siap disalurkan ke HR partner</span>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1 shadow-sm">
                <span className="text-xs text-slate-500 block font-semibold">Mock Technical Interview</span>
                <span className="text-2xl font-black text-amber-600 font-mono">LULUS</span>
                <span className="text-[11px] text-slate-400 block">Evaluasi oleh Senior Engineer</span>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1 shadow-sm">
                <span className="text-xs text-slate-500 block font-semibold">Lamaran Aktif Terkirim</span>
                <span className="text-2xl font-black text-indigo-600 font-mono">{profile.careerPrep.applicationsCount} Lowongan</span>
                <span className="text-[11px] text-slate-400 block">Status: Interview Stage</span>
              </div>
            </div>

            {/* Partner Job List */}
            <div className="space-y-4 pt-2">
              <h4 className="text-sm font-bold text-slate-800">Rekomendasi Lowongan Eksklusif Lulusan MIKADATA:</h4>

              <div className="space-y-3">
                {profile.careerPrep.partnerJobMatches.map(job => (
                  <div key={job.id} className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                    <div className="flex items-center space-x-4">
                      <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-xl object-cover border border-slate-200" />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h5 className="text-base font-bold text-slate-900">{job.role}</h5>
                          <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded">
                            Match {job.matchPercentage}%
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 font-medium">{job.company} • {job.location}</p>
                        <p className="text-[11px] font-mono text-emerald-700 font-bold mt-0.5">{job.salaryRange}</p>
                      </div>
                    </div>

                    <button
                      disabled={appliedJobs[job.id]}
                      onClick={() => handleApplyJob(job.id)}
                      className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all ${
                        appliedJobs[job.id]
                          ? 'bg-slate-100 text-emerald-700 border border-emerald-200 cursor-default'
                          : 'bg-red-600 hover:bg-red-700 text-white shadow-sm'
                      }`}
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>{appliedJobs[job.id] ? 'Laporan Terkirim ✓' : 'Lamar 1-Click'}</span>
                    </button>
                  </div>
                ))}
              </div>

            </div>

          </div>
        )}

        {/* TAB 5: CERTIFICATES & BADGES */}
        {activeTab === 'certificate' && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-slate-900">Sertifikat Kelulusan Verified MIKADATA</h3>
              <p className="text-xs text-slate-500">Sertifikat terakreditasi resmi yang diakui oleh 1,000+ Hiring Partners.</p>
            </div>

            {/* Certificate Mock Card */}
            <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 max-w-2xl mx-auto shadow-md relative text-center space-y-6">
              
              <div className="flex items-center justify-center space-x-2">
                <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center font-black text-sm text-white">MD</div>
                <span className="text-xl font-black tracking-wider text-slate-900">MIKADATA INDONESIA</span>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-mono uppercase text-red-600 font-bold tracking-widest block">CERTIFICATE OF EXCELLENCE</span>
                <h2 className="text-2xl font-black text-slate-900">{profile.name}</h2>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Telah menyelesaikan dengan hasil SANGAT MEMUASKAN seluruh kurikulum kualifikasi profesional pada program
                </p>
                <p className="text-sm font-bold text-red-600 pt-1">{profile.enrolledBootcamp}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs pt-4 border-t border-slate-100 max-w-sm mx-auto">
                <div>
                  <span className="text-slate-400 block text-[10px]">ID Sertifikat:</span>
                  <span className="font-mono text-slate-800 font-bold">{profile.studentId}-CERT</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Status Akreditasi:</span>
                  <span className="text-emerald-600 font-bold">VERIFIED VALID</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => alert('Mengunduh Sertifikat Digital PDF...')}
                  className="px-6 py-3 rounded-xl font-bold text-xs bg-red-600 hover:bg-red-700 text-white flex items-center justify-center space-x-2 mx-auto shadow-sm transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh Sertifikat PDF Official</span>
                </button>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* Booking Mentoring Modal */}
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full space-y-4 text-slate-900 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h4 className="text-base font-bold text-slate-900">Jadwalkan Mentoring 1-on-1</h4>
              <button onClick={() => setBookingModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {!bookingSuccess ? (
              <div className="space-y-3 text-xs">
                <p className="text-slate-600 font-medium">Pilih topik pembahasan dengan Senior Instructor Rian Hidayat:</p>
                <select className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-medium">
                  <option>Code Review & Bug Fixing Phase 2</option>
                  <option>Persiapan Mock Technical Interview</option>
                  <option>Konsultasi Arsitektur Database Final Project</option>
                </select>

                <p className="text-slate-600 font-medium pt-2">Pilih Slot Waktu:</p>
                <div className="grid grid-cols-2 gap-2">
                  <button className="p-2.5 rounded-xl bg-red-50 border border-red-300 text-red-700 font-bold">Besok, 14:00 WIB</button>
                  <button className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100">Lusa, 16:00 WIB</button>
                </div>

                <button
                  onClick={() => setBookingSuccess(true)}
                  className="w-full py-3 rounded-xl font-bold bg-red-600 hover:bg-red-700 text-white shadow-sm mt-2 transition-colors"
                >
                  Konfirmasi Booking Slot
                </button>
              </div>
            ) : (
              <div className="text-center py-4 space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h5 className="font-bold text-sm text-slate-900">Slot Mentoring Berhasil Dipesan!</h5>
                <p className="text-xs text-slate-500">Tautan Zoom telah dikirimkan ke email registered kamu.</p>
                <button
                  onClick={() => { setBookingSuccess(false); setBookingModalOpen(false); }}
                  className="px-6 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                >
                  Tutup
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
