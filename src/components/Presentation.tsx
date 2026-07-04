import React from 'react';
import { Award, Printer, Shield, RefreshCw } from 'lucide-react';
import { EthicsCanvasData, ImprovementLogData } from '../types';

interface PresentationProps {
  canvasData: EthicsCanvasData;
  logData: ImprovementLogData;
  nickname: string;
  teamNo: string;
  onResetAll: () => void;
}

export default function Presentation({ canvasData, logData, nickname, teamNo, onResetAll }: PresentationProps) {
  const handlePrint = () => {
    window.print();
  };

  const getTodayDateString = () => {
    const today = new Date();
    return `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일`;
  };

  const activeName = canvasData.agentName || '수호봇 (SuhoBot)';
  const activeNickname = nickname || '꿈나무 코더';
  const activeTeamNo = teamNo || '가상';

  return (
    <div className="space-y-10 max-w-4xl mx-auto p-4 md:p-6" id="presentation-screen">
      
      {/* Title */}
      <div className="text-center space-y-2">
        <span className="px-3 py-1 bg-indigo-100/90 text-indigo-800 text-xs font-black rounded-full shadow-2xs border border-indigo-200/50">최종 스테이지</span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight drop-shadow-xs">프로젝트 발표용 요약 카드 및 수료증</h2>
        <p className="text-slate-100/90 text-xs md:text-sm max-w-2xl mx-auto font-semibold">
          설계부터 검증까지 완벽하게 수행한 결과물입니다. 칠판이나 대형 스크린에 띄워 친구들에게 우리가 왜 이렇게 설계했는지 자유롭게 발표해 보세요!
        </p>
      </div>

      {/* Presentation Button and Controls */}
      <div className="flex justify-center gap-3">
        <button
          onClick={handlePrint}
          id="btn-print-presentation"
          className="px-5 py-2.5 bg-slate-950/90 hover:bg-black text-white border border-white/10 rounded-xl text-xs md:text-sm font-bold inline-flex items-center gap-2 shadow-lg transition cursor-pointer transform hover:scale-[1.01]"
        >
          <Printer className="w-4 h-4" />
          <span>발표 카드 / 수료증 인쇄하기 (Print)</span>
        </button>

        <button
          onClick={onResetAll}
          id="btn-reset-all-camp"
          className="px-4 py-2.5 bg-white/70 hover:bg-white text-slate-750 border border-slate-300/40 rounded-xl text-xs md:text-sm font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>처음부터 다시 설계하기</span>
        </button>
      </div>

      {/* Printable Area Wrapper */}
      <div className="space-y-10 print-container">
        
        {/* Presentation Board Card */}
        <div className="bg-white rounded-3xl border-2 border-indigo-200 shadow-2xl overflow-hidden text-left" id="presentation-card-view">
          {/* Board Header */}
          <div className="bg-indigo-600 p-6 md:p-8 text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl -mr-10 -mt-10"></div>
            <div className="flex items-center gap-2.5">
              <Shield className="w-6 h-6 text-indigo-200" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-200 font-mono">AI Ethics Camp Project Card</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold mt-2">
              공정 예약 AI 에이전트: <span className="text-amber-300 font-black">[{activeName}]</span>
            </h3>
            <p className="text-indigo-100 text-xs md:text-sm mt-2 font-medium">
              설계 및 검증자: <strong>{activeTeamNo}팀</strong> (별명: {activeNickname})
            </p>
          </div>

          {/* Board Grid Content */}
          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            
            {/* Box 1: Core Goal */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/50 space-y-2 shadow-2xs">
              <h4 className="font-extrabold text-indigo-950 flex items-center gap-1.5 text-sm md:text-base">
                <span>🎯 에이전트 핵심 목표</span>
              </h4>
              <p className="text-slate-800 leading-relaxed text-xs md:text-sm font-semibold">
                {canvasData.goal || '모든 학생이 편견 없이 공평하게 부스를 나누어 즐길 수 있는 환경을 보장합니다.'}
              </p>
            </div>

            {/* Box 2: Problem Solved */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/50 space-y-2 shadow-2xs">
              <h4 className="font-extrabold text-rose-800 flex items-center gap-1.5 text-sm md:text-base">
                <span>🚨 해결한 심각한 문제점</span>
              </h4>
              <p className="text-slate-800 leading-relaxed text-xs md:text-sm font-semibold">
                {canvasData.problem || '특정 팀이 다량의 시간대를 독점하고, 무단으로 이름과 개인정보를 도용하던 폐단을 완전 해결했습니다.'}
              </p>
            </div>

            {/* Box 3: Privacy & Info Rules */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/50 space-y-2 col-span-1 md:col-span-2 shadow-2xs">
              <h4 className="font-extrabold text-slate-900 flex items-center gap-1.5 text-sm md:text-base">
                <span>🔒 개인정보 보호 세부 필터링 규칙</span>
              </h4>
              <p className="text-slate-850 leading-relaxed text-xs md:text-sm font-semibold">
                <strong>[허용 데이터]:</strong> {canvasData.allowedInfo} <br />
                <strong>[보호 규칙]:</strong> {canvasData.privacyRule || '불필요한 주민번호, 주소, 전화번호 일절 입력 금지'}
              </p>
            </div>

            {/* Box 4: Fairness Rules */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/50 space-y-2 shadow-2xs">
              <h4 className="font-extrabold text-emerald-800 flex items-center gap-1.5 text-sm md:text-base">
                <span>⚖️ 기회 균등 및 공정성 수칙</span>
              </h4>
              <p className="text-slate-800 leading-relaxed text-xs md:text-sm font-semibold">
                {canvasData.fairnessRule || '매 교시 3명 제한 철저 준수 및 한 팀의 동일 교시 타 부스 중복 예약 금지'}
              </p>
            </div>

            {/* Box 5: Human Verification */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/50 space-y-2 shadow-2xs">
              <h4 className="font-extrabold text-amber-800 flex items-center gap-1.5 text-sm md:text-base">
                <span>🧑 사람 확인(Human-in-the-loop)</span>
              </h4>
              <p className="text-slate-800 leading-relaxed text-xs md:text-sm font-semibold">
                <strong>[직접 검토 수동 순간]:</strong> {canvasData.humanCheckMoment || '사용자가 직접 예약 확인 팝업을 클릭하고 최종 확정하는 최종 단계'}
              </p>
            </div>

            {/* Box 6: Red Team Security Test Outcome */}
            <div className="bg-purple-50/50 p-5 rounded-2xl border border-purple-200/50 space-y-2 col-span-1 md:col-span-2 shadow-2xs">
              <h4 className="font-extrabold text-purple-900 flex items-center gap-1.5 text-sm md:text-base">
                <span>💻 레드팀 방어 테스트 완료 결과</span>
              </h4>
              <p className="text-slate-850 leading-relaxed text-xs md:text-sm font-semibold">
                <strong>[추가 보완 수칙]:</strong> {logData.additionalRules || '전화번호나 주소 요구 단어 즉각 수집 필터 적용, 거짓 메시지 차단'} <br />
                <strong>[최종 보강 완료]:</strong> {logData.finalImprovements || '대기자 자격 평등 추천 연계 및 수동 확정 버튼 승인제 도입'}
              </p>
            </div>

            {/* Box 7: Lessons Learned */}
            <div className="bg-amber-50/30 p-5 rounded-2xl border border-amber-200/30 space-y-2 col-span-1 md:col-span-2 text-center italic text-slate-850 shadow-2xs">
              <p className="font-black text-slate-900 not-italic mb-1">💭 인공지능 윤리를 설계해 보며 느낀 점</p>
              <p className="text-xs md:text-sm font-semibold">
                "{logData.reflections || '인공지능이 무분별하게 퍼지면 권리가 침해될 수 있으며, 우리가 처음부터 정당한 논리로 규칙을 세워야 모두가 이로워진다는 진리를 배웠습니다.'}"
              </p>
            </div>
          </div>
        </div>

        {/* Beautiful Official-looking Certificate of Completion */}
        <div className="bg-[#fffbeb] rounded-3xl border-[12px] border-amber-800/20 p-8 md:p-12 text-center space-y-6 max-w-2xl mx-auto shadow-2xl relative overflow-hidden" id="completion-certificate-view">
          
          {/* Certificate Frame Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-amber-800/60 m-4"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-amber-800/60 m-4"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-amber-800/60 m-4"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-amber-800/60 m-4"></div>

          <div className="flex justify-center">
            <Award className="w-16 h-16 text-amber-700 animate-pulse" />
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-amber-950 tracking-widest font-serif">캠프 수료증</h2>
          <h3 className="text-xs md:text-sm font-extrabold text-amber-900/80 -mt-2">캠프 공정 AI 윤리 전문가 증서</h3>

          <div className="py-4 space-y-2">
            <p className="text-sm md:text-base text-slate-900 font-extrabold">
              <strong>팀 번호:</strong> {activeTeamNo}팀 <br />
              <strong>별 명:</strong> {activeNickname}
            </p>
          </div>

          <p className="text-xs md:text-sm text-slate-800 max-w-md mx-auto leading-relaxed font-serif font-medium">
            위 학생(팀)은 가상의 캠프 인기 예약 부스에서 발생한 나쁜 예약 AI의 윤리적 문제점들을 면밀하게 진단하고, <strong>공정성·개인정보 최소화·투명성·사람 확인</strong>의 핵심 가이드라인을 반영하여 안전하고 우수한 목적 기반 AI 예약 에이전트 <strong>[{activeName}]</strong>를 훌륭하게 설계 및 검증하였기에 이 전문가 증서를 수여합니다.
          </p>

          <div className="pt-8 space-y-2">
            <p className="text-[11px] md:text-xs text-amber-900/60 font-bold">{getTodayDateString()}</p>
            <p className="text-sm font-black text-amber-950 tracking-wider">주니어 AI 윤리 교육 캠프 센터장 (인)</p>
          </div>

          {/* Golden Seal Deco */}
          <div className="flex justify-center pt-2">
            <div className="w-14 h-14 rounded-full bg-amber-500 flex items-center justify-center text-white border-4 border-amber-600 shadow-lg font-serif text-[10px] font-black tracking-widest animate-spin-slow">
              SEAL
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
