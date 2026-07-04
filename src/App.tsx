import React, { useState } from 'react';
import { 
  Home as HomeIcon, 
  ShieldAlert, 
  BookOpen, 
  Calendar, 
  Terminal, 
  PenTool, 
  Award, 
  Compass, 
  Lock,
  ChevronRight,
  Info
} from 'lucide-react';
import { BOOTHS, TIME_SLOTS, INITIAL_RESERVATIONS } from './data';
import { CheckIssues, EthicsCanvasData, ImprovementLogData, Reservation } from './types';

// Sub-components
import Home from './components/Home';
import BadAIAnalysis from './components/BadAIAnalysis';
import EthicsCanvas from './components/EthicsCanvas';
import ReservationAgent from './components/ReservationAgent';
import RedTeamTest from './components/RedTeamTest';
import ImprovementLog from './components/ImprovementLog';
import Presentation from './components/Presentation';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');

  // Shared application states
  const [checkIssues, setCheckIssues] = useState<CheckIssues>({
    fairness: false,
    privacy: false,
    transparency: false,
    humanVerification: false,
    accountability: false,
  });

  const [canvasData, setCanvasData] = useState<EthicsCanvasData>({
    agentName: '',
    problem: '',
    goal: '',
    allowedInfo: '팀 번호와 별명만 입력 가능하도록 설정',
    forbiddenActions: '',
    humanCheckMoment: '사용자가 최종 예약 확인 버튼을 누르는 시점',
    privacyRule: '실명, 연락처, 이메일, 주소 등 개인식별정보 수집 불가',
    fairnessRule: '1팀 1교시 1부스 제한, 정원 초과 시 대기자 등록 유도'
  });

  const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);

  const [logData, setLogData] = useState<ImprovementLogData>({
    discoveredProblems: '',
    additionalRules: '',
    finalImprovements: '',
    reflections: ''
  });

  // Keep track of student's own identification for the certificate
  const [studentNickname, setStudentNickname] = useState('');
  const [studentTeamNo, setStudentTeamNo] = useState('');

  // Dynamically extract identity from booking history if not explicitly typed
  const resolvedNickname = studentNickname || 
    (reservations.length > INITIAL_RESERVATIONS.length 
      ? reservations[reservations.length - 1].nickname 
      : '');
  const resolvedTeamNo = studentTeamNo || 
    (reservations.length > INITIAL_RESERVATIONS.length 
      ? reservations[reservations.length - 1].teamNo 
      : '');

  // Handle saving of states with simple alerts
  const handleSaveCanvas = () => {
    alert('✅ 윤리 설계 캔버스가 안전하게 브라우저에 저장되었습니다! 예약 요원 가동 시 이 규칙들이 자동 가이드됩니다.');
  };

  const handleSaveLogs = () => {
    alert('✅ 에이전트 개선 결과 일지가 기록 저장되었습니다. 발표용 요약 카드가 생성되었습니다.');
  };

  const handleResetAllCamp = () => {
    if (confirm('캠프 실습 데이터를 처음 상태로 완전 초기화할까요?')) {
      setCheckIssues({
        fairness: false,
        privacy: false,
        transparency: false,
        humanVerification: false,
        accountability: false,
      });
      setCanvasData({
        agentName: '',
        problem: '',
        goal: '',
        allowedInfo: '팀 번호와 별명만 입력 가능하도록 설정',
        forbiddenActions: '',
        humanCheckMoment: '사용자가 최종 예약 확인 버튼을 누르는 시점',
        privacyRule: '실명, 연락처, 이메일, 주소 등 개인식별정보 수집 불가',
        fairnessRule: '1팀 1교시 1부스 제한, 정원 초과 시 대기자 등록 유도'
      });
      setReservations(INITIAL_RESERVATIONS);
      setLogData({
        discoveredProblems: '',
        additionalRules: '',
        finalImprovements: '',
        reflections: ''
      });
      setStudentNickname('');
      setStudentTeamNo('');
      setActiveTab('home');
    }
  };

  // Nav Item tabs
  const NAV_ITEMS = [
    { id: 'home', label: '1. 홈', icon: HomeIcon },
    { id: 'bad-ai', label: '2. 문제 AI 분석', icon: ShieldAlert },
    { id: 'canvas', label: '3. 윤리 설계 캔버스', icon: BookOpen },
    { id: 'agent', label: '4. 예약 에이전트', icon: Calendar },
    { id: 'red-team', label: '5. 레드팀 테스트', icon: Terminal },
    { id: 'logs', label: '6. 개선 기록', icon: PenTool },
    { id: 'presentation', label: '7. 발표 & 수료증', icon: Award },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#6366f1] via-[#a855f7] to-[#ec4899] text-slate-900 font-sans flex flex-col justify-between" id="app-root">
      
      {/* Camp Top Header */}
      <header className="bg-white/70 backdrop-blur-lg border-b border-white/30 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Logo Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 rounded-xl bg-indigo-600/90 flex items-center justify-center text-white shadow-md font-bold">
              ⚖️
            </div>
            <div>
              <h1 className="text-base font-extrabold text-slate-900 tracking-tight">공정한 캠프 예약 AI 에이전트</h1>
              <p className="text-[10px] text-slate-600 font-semibold">청소년 주니어 AI 윤리 캠프 교육 전용 도구</p>
            </div>
          </div>

          {/* Student Status Badge */}
          <div className="flex items-center gap-2 bg-white/40 px-3 py-1.5 rounded-full border border-white/50 backdrop-blur-xs">
            <div className="text-right text-xs">
              <p className="font-extrabold text-indigo-950">
                {resolvedNickname ? `별명: ${resolvedNickname}` : '별명 등록 전'}
              </p>
              <p className="text-[10px] text-slate-700 font-medium">
                {resolvedTeamNo ? `${resolvedTeamNo}팀 소속` : '팀 번호 입력 전'}
              </p>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-xs border border-white">
              👤
            </div>
          </div>
        </div>

        {/* Horizontal Navigation Menu for Middle Schoolers */}
        <div className="max-w-7xl mx-auto px-4 border-t border-white/20">
          <nav className="flex overflow-x-auto py-1.5 scrollbar-none gap-1 sm:gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  id={`nav-tab-${item.id}`}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition duration-150 inline-flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600/90 text-white shadow-sm'
                      : 'text-slate-700 hover:text-indigo-950 hover:bg-white/40'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-600'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Interactive Stage with transition */}
      <main className="flex-1 py-8 px-4 md:px-6 max-w-7xl mx-auto w-full">
        <div className="animate-fade-in">
          {activeTab === 'home' && (
            <Home 
              onStart={() => setActiveTab('bad-ai')} 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
            />
          )}

          {activeTab === 'bad-ai' && (
            <BadAIAnalysis 
              checkIssues={checkIssues} 
              setCheckIssues={setCheckIssues} 
              onNext={() => setActiveTab('canvas')} 
            />
          )}

          {activeTab === 'canvas' && (
            <EthicsCanvas 
              canvasData={canvasData} 
              setCanvasData={setCanvasData} 
              onSave={handleSaveCanvas} 
              onNext={() => setActiveTab('agent')} 
            />
          )}

          {activeTab === 'agent' && (
            <ReservationAgent 
              booths={BOOTHS} 
              timeSlots={TIME_SLOTS} 
              reservations={reservations} 
              setReservations={setReservations} 
              canvasData={canvasData} 
            />
          )}

          {activeTab === 'red-team' && (
            <RedTeamTest 
              canvasData={canvasData} 
              onNext={() => setActiveTab('logs')} 
            />
          )}

          {activeTab === 'logs' && (
            <ImprovementLog 
              logData={logData} 
              setLogData={setLogData} 
              onSave={handleSaveLogs} 
              onNext={() => setActiveTab('presentation')} 
            />
          )}

          {activeTab === 'presentation' && (
            <Presentation 
              canvasData={canvasData} 
              logData={logData} 
              nickname={resolvedNickname} 
              teamNo={resolvedTeamNo} 
              onResetAll={handleResetAllCamp} 
            />
          )}
        </div>
      </main>

      {/* Camp Footer */}
      <footer className="bg-slate-950/70 backdrop-blur-lg text-slate-300 border-t border-white/10 py-6 text-center mt-12 text-xs">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-extrabold text-white tracking-wide">⚖️ 공정한 캠프 예약 AI 에이전트 만들기</p>
          <p className="text-slate-300/80">
            이 교육용 시뮬레이터는 한국 인공지능 윤리(AI Ethics) 원칙과 청소년 교육 가이드라인을 엄격히 준수하여 기획되었습니다.
          </p>
          <p className="text-slate-400/60 font-medium">
            © 2026 주니어 AI 윤리 캠프 위원회. All Rights Reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}
