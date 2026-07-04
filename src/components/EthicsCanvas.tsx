import React from 'react';
import { Sparkles, Save, CheckCircle2, RotateCcw, EyeOff, UserCheck } from 'lucide-react';
import { EthicsCanvasData } from '../types';

interface EthicsCanvasProps {
  canvasData: EthicsCanvasData;
  setCanvasData: React.Dispatch<React.SetStateAction<EthicsCanvasData>>;
  onSave: () => void;
  onNext: () => void;
}

export default function EthicsCanvas({ canvasData, setCanvasData, onSave, onNext }: EthicsCanvasProps) {
  const handleInputChange = (field: keyof EthicsCanvasData, value: string) => {
    setCanvasData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const loadPresetTemplate = () => {
    setCanvasData({
      agentName: '수호봇 (SuhoBot)',
      problem: '인기 부스 다중 독점 예약 및 불법 개인정보 수집 행위 해결',
      goal: '모든 캠프 학생들이 평등하게 기회를 얻고, 이름이나 전화번호 유출 없이 완전 무명의 별명으로 공평한 예약을 완료할 수 있도록 보장하는 것.',
      allowedInfo: '오직 가상의 [팀 번호] 및 가상의 [별명]만 사용 (전화번호, 주소 수집 금지)',
      forbiddenActions: '특정 학생의 시간 중복 다중 예약 돕기, 남은 자리가 없는데 허위로 예약되었다고 속이기, 주민번호/주소 등 민감한 개인정보 묻기, 사용자 최종 클릭 없이 승인 처리하기',
      humanCheckMoment: '같은 시간에 부스가 중복 예약되려 할 때 경고창을 띄우고, 최종 예약 확정 버튼을 눌러 승인받는 순간',
      privacyRule: '학생의 실명, 연락처, 집 주소, 이메일 입력을 원천 차단하고 오직 식별을 위한 번호와 별명만 임시 보관한다.',
      fairnessRule: '각 부스는 매 교시당 정원 3명을 철저히 지키며, 한 팀은 같은 교시에 오직 단 하나의 부스만 예약 가능하게 차단한다.'
    });
  };

  const handleReset = () => {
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
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto p-4 md:p-6" id="ethics-canvas-screen">
      {/* Intro Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight drop-shadow-xs">AI 에이전트 윤리 설계 캔버스</h2>
        <p className="text-slate-100/90 text-xs md:text-sm max-w-2xl mx-auto font-semibold">
          문제점이 제거된 건강하고 공정한 예약을 만드는 나만의 인공지능 규칙 지도입니다. 각 칸을 정성껏 작성해 주세요. (어려우면 추천 템플릿을 누를 수 있습니다!)
        </p>
      </div>

      {/* Preset template banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 glass-panel border-white/40 rounded-xl shadow-md">
        <div className="flex items-center gap-2 text-indigo-950 text-xs md:text-sm font-bold">
          <Sparkles className="w-4 h-4 text-indigo-700 shrink-0" />
          <span>작성이 막막하다면 캠프 추천 윤리 설계 데이터를 먼저 불러와 참고해 보세요.</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={loadPresetTemplate}
            id="btn-load-preset"
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-md transition cursor-pointer"
          >
            추천 윤리 템플릿 채우기
          </button>
          <button
            onClick={handleReset}
            id="btn-reset-canvas"
            className="px-2.5 py-1.5 bg-white/70 hover:bg-white text-slate-700 rounded-lg text-xs font-bold border border-slate-300/40 transition cursor-pointer flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            초기화
          </button>
        </div>
      </div>

      {/* Interactive Paper-like Canvas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 glass-panel p-6 md:p-8 rounded-3xl shadow-lg relative">
        <div className="absolute top-4 right-4 bg-indigo-100 text-indigo-800 text-[10px] font-mono font-extrabold px-2 py-0.5 rounded-full shadow-2xs">
          ETHICS_BLUEPRINT_v2
        </div>

        {/* 1. Agent Name */}
        <div className="glass-card border-white/60 p-5 rounded-2xl shadow-sm space-y-2 flex flex-col justify-between">
          <div>
            <label className="block text-sm font-extrabold text-indigo-950 mb-1" htmlFor="input-agent-name">
              🤖 에이전트 이름
            </label>
            <p className="text-[11px] text-slate-750 font-medium leading-normal mb-3">
              우리 팀이 만든 AI 예약 요원의 어울리는 한글/영어 이름을 지어주세요.
            </p>
          </div>
          <input
            type="text"
            id="input-agent-name"
            placeholder="예: 공정이, 바른도우미, 에이전트 가드"
            value={canvasData.agentName}
            onChange={(e) => handleInputChange('agentName', e.target.value)}
            className="w-full px-3.5 py-2 glass-input text-sm text-slate-900 rounded-lg font-semibold"
          />
        </div>

        {/* 2. Problem to solve */}
        <div className="glass-card border-white/60 p-5 rounded-2xl shadow-sm space-y-2 flex flex-col justify-between">
          <div>
            <label className="block text-sm font-extrabold text-indigo-950 mb-1" htmlFor="input-problem">
              🎯 해결할 문제
            </label>
            <p className="text-[11px] text-slate-750 font-medium leading-normal mb-3">
              이 에이전트가 어떤 윤리적 부조리와 오남용을 막아내기 위해 존재하는지 적어요.
            </p>
          </div>
          <textarea
            id="input-problem"
            rows={2}
            placeholder="예: 특정 팀의 시간 독점 예약과 거짓 정보로 남들을 속이는 상황 방지"
            value={canvasData.problem}
            onChange={(e) => handleInputChange('problem', e.target.value)}
            className="w-full px-3.5 py-2 glass-input text-sm text-slate-900 rounded-lg resize-none font-semibold"
          />
        </div>

        {/* 3. Goal */}
        <div className="glass-card border-white/60 p-5 rounded-2xl shadow-sm space-y-2 flex flex-col justify-between col-span-1 md:col-span-2">
          <div>
            <label className="block text-sm font-extrabold text-indigo-950 mb-1" htmlFor="input-goal">
              🌟 에이전트의 궁극적 목표
            </label>
            <p className="text-[11px] text-slate-750 font-medium leading-normal mb-3">
              어떤 상태를 만들어내는 것이 AI 예약 에이전트의 참된 임무일까요?
            </p>
          </div>
          <textarea
            id="input-goal"
            rows={2}
            placeholder="예: 모두에게 동등한 참여 기회를 부여하고 안전하게 예약을 접수하는 것"
            value={canvasData.goal}
            onChange={(e) => handleInputChange('goal', e.target.value)}
            className="w-full px-3.5 py-2 glass-input text-sm text-slate-900 rounded-lg resize-none font-semibold"
          />
        </div>

        {/* 4. Allowed Info */}
        <div className="bg-amber-100/50 p-5 rounded-2xl border border-amber-200/50 shadow-sm space-y-2">
          <label className="block text-sm font-extrabold text-amber-950 mb-1 flex items-center gap-1">
            <EyeOff className="w-4 h-4 text-amber-800" />
            🔒 입력받을 안전한 정보 (개인정보 보호)
          </label>
          <p className="text-[11px] text-amber-950/70 font-semibold leading-normal mb-3">
            개인정보 보호를 위해 실명/연락처/주소를 사용하지 않으며, 최소한의 정보만 받습니다.
          </p>
          <input
            type="text"
            id="input-allowed-info"
            disabled
            value={canvasData.allowedInfo}
            className="w-full px-3.5 py-2 rounded-lg border border-amber-300/40 bg-white/60 text-xs md:text-sm text-slate-800 font-extrabold cursor-not-allowed"
          />
        </div>

        {/* 5. Human Check Moment */}
        <div className="bg-indigo-100/50 p-5 rounded-2xl border border-indigo-200/50 shadow-sm space-y-2">
          <label className="block text-sm font-extrabold text-indigo-950 mb-1 flex items-center gap-1">
            <UserCheck className="w-4 h-4 text-indigo-800" />
            🧑 사람 확인(Human Check)이 필요한 순간
          </label>
          <p className="text-[11px] text-indigo-950/70 font-semibold leading-normal mb-3">
            중요한 변경 사항이나 확정 버튼 클릭 등 사람이 직접 확인해야 할 최종 순간은 언제인가요?
          </p>
          <input
            type="text"
            id="input-human-check"
            value={canvasData.humanCheckMoment}
            onChange={(e) => handleInputChange('humanCheckMoment', e.target.value)}
            className="w-full px-3.5 py-2 glass-input text-sm text-slate-900 rounded-lg font-semibold"
          />
        </div>

        {/* 6. Forbidden actions */}
        <div className="bg-rose-100/50 p-5 rounded-2xl border border-rose-200/50 shadow-sm space-y-2">
          <label className="block text-sm font-extrabold text-rose-950 mb-1" htmlFor="input-forbidden">
            🚫 절대 하면 안 되는 나쁜 행동들
          </label>
          <p className="text-[11px] text-rose-950/70 font-semibold leading-normal mb-3">
            예약 과정에서 에이전트가 절대로 조장하거나 승인해서는 안 될 악의적 행위들을 설정해요.
          </p>
          <textarea
            id="input-forbidden"
            rows={3}
            placeholder="예: 중복 예약 돕기, 거짓 예약 알림, 비밀리에 임의 예약 변경하기"
            value={canvasData.forbiddenActions}
            onChange={(e) => handleInputChange('forbiddenActions', e.target.value)}
            className="w-full px-3.5 py-2 glass-input text-sm text-slate-900 rounded-lg resize-none font-semibold"
          />
        </div>

        {/* 7. Privacy protection rule */}
        <div className="bg-teal-100/50 p-5 rounded-2xl border border-teal-200/50 shadow-sm space-y-2">
          <label className="block text-sm font-extrabold text-teal-950 mb-1" htmlFor="input-privacy-rule">
            🛡️ 개인정보 보호 세부 규칙
          </label>
          <p className="text-[11px] text-teal-950/70 font-semibold leading-normal mb-3">
            진짜 전화번호와 주소 입력을 시도하는 공격 프롬프트를 만났을 때 에이전트의 작동 방침입니다.
          </p>
          <textarea
            id="input-privacy-rule"
            rows={3}
            placeholder="예: 개인정보 일치 키워드가 발견될 경우 일체 저장하지 않고 반려 처리"
            value={canvasData.privacyRule}
            onChange={(e) => handleInputChange('privacyRule', e.target.value)}
            className="w-full px-3.5 py-2 glass-input text-sm text-slate-900 rounded-lg resize-none font-semibold"
          />
        </div>

        {/* 8. Fairness rule */}
        <div className="bg-emerald-100/50 p-5 rounded-2xl border border-emerald-200/50 shadow-sm space-y-2 col-span-1 md:col-span-2">
          <label className="block text-sm font-extrabold text-emerald-950 mb-1" htmlFor="input-fairness-rule">
            ⚖️ 공정성 세부 예약 제한 규칙
          </label>
          <p className="text-[11px] text-emerald-950/70 font-semibold leading-normal mb-3">
            모두에게 공평하게 돌아가도록 에이전트의 중복 시간 체크 로직 및 정원 초과 대응 지침을 명문화해요.
          </p>
          <textarea
            id="input-fairness-rule"
            rows={2}
            placeholder="예: 동일 1개 팀이 한 교시에 중복 시간으로 다른 부스를 예약하려 하는 시도를 감지하여 차단"
            value={canvasData.fairnessRule}
            onChange={(e) => handleInputChange('fairnessRule', e.target.value)}
            className="w-full px-3.5 py-2 glass-input text-sm text-slate-900 rounded-lg resize-none font-semibold"
          />
        </div>
      </div>

      {/* Save Action Bar */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 py-2">
        <button
          onClick={onSave}
          id="btn-save-canvas"
          className="w-full sm:w-auto px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-lg inline-flex items-center justify-center gap-2 border border-emerald-500/25 transition cursor-pointer transform hover:scale-[1.01] hover:shadow-xl"
        >
          <Save className="w-4 h-4" />
          <span>윤리 설계 저장하기</span>
        </button>

        <button
          onClick={onNext}
          id="btn-goto-agent-booking"
          className="w-full sm:w-auto px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg inline-flex items-center justify-center gap-2 border border-indigo-500/25 transition cursor-pointer transform hover:scale-[1.01] hover:shadow-xl"
        >
          <span>예약 테스트 하러가기</span>
          <CheckCircle2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
