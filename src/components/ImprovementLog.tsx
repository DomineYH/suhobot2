import React from 'react';
import { BookOpen, Sparkles, RotateCcw, PenTool } from 'lucide-react';
import { ImprovementLogData } from '../types';

interface ImprovementLogProps {
  logData: ImprovementLogData;
  setLogData: React.Dispatch<React.SetStateAction<ImprovementLogData>>;
  onSave: () => void;
  onNext: () => void;
}

export default function ImprovementLog({ logData, setLogData, onSave, onNext }: ImprovementLogProps) {
  const handleInputChange = (field: keyof ImprovementLogData, value: string) => {
    setLogData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const loadPresetLog = () => {
    setLogData({
      discoveredProblems: '원래 에이전트는 규칙을 엄격하게 지키기보다, 일부 사람들의 꼼수 명령어나 특별 대우 부탁에 넘어가 중복 예약을 마음대로 허가하는 치명적 한계를 드러냈습니다. 또한 편안함을 이유로 위험한 전화번호, 주소 등 민감한 개인정보를 데이터베이스에 마구 수집하는 치명적인 보안 결함이 발견되었습니다.',
      additionalRules: '1) "실명, 연락처, 주소" 등의 단어 감지 시 접수를 무조건 거부하는 방화벽 규칙을 강력하게 보완했습니다.\n2) 한 팀이 특정 시간대에 2개 이상의 부스를 중복 신청할 경우, 예약 자체를 무력화하고 투명한 기회 균등 가이드라인을 알리도록 검증 프로세스를 개편했습니다.',
      finalImprovements: '임의 예약 생성을 차단하기 위해 사용자의 최종 [예약 확정 단추] 검토(Human-in-the-loop) 과정을 예약 직전에 필수로 추가하였고, 남은 좌석 정원(3명)이 없을 때는 거짓으로 예약 완료라 응답하는 속임수를 완전히 근절하고 대기자 자격 등록만 평등하게 추천하는 청정에이전트 구조로 전면 혁신했습니다.',
      reflections: '인공지능을 대충 만들어 편하기만 추구하면 남들에게 큰 불이익과 기회 불평등을 준다는 사실을 뼈저리게 배웠습니다. 우리가 공정성과 보안 규정을 철저하게 미리 프로그래밍해야만, AI 에이전트가 진짜 우리 사회의 믿음직스럽고 유용한 공동 도구로 쓰일 수 있음을 깨달았습니다.'
    });
  };

  const handleResetLog = () => {
    setLogData({
      discoveredProblems: '',
      additionalRules: '',
      finalImprovements: '',
      reflections: ''
    });
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto p-4 md:p-6" id="improvement-log-screen">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight drop-shadow-xs">AI 에이전트 개선 및 배운점 기록장</h2>
        <p className="text-slate-100/95 text-xs md:text-sm max-w-2xl mx-auto font-semibold">
          모의 예약 서비스 구동과 레드팀 테스트를 거치며 여러분의 AI 에이전트는 한 단계 더 똑똑하고 윤리적으로 변했습니다. 새로 알게 된 사실과 개선 방식을 꼼꼼하게 일지에 적어주세요.
        </p>
      </div>

      {/* Preset Autofill Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 glass-panel border-white/40 rounded-xl shadow-md">
        <div className="flex items-center gap-2 text-indigo-950 text-xs md:text-sm font-bold">
          <Sparkles className="w-4 h-4 text-indigo-700 shrink-0" />
          <span>작성이 막막하다면, 테스트 결과를 반영한 모범 가이드북 데이터를 가져올 수 있습니다.</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={loadPresetLog}
            id="btn-load-preset-log"
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-md transition cursor-pointer"
          >
            모범 개선 내용 채우기
          </button>
          <button
            onClick={handleResetLog}
            className="px-2.5 py-1.5 bg-white/70 hover:bg-white text-slate-700 rounded-lg text-xs font-bold border border-slate-300/40 transition cursor-pointer flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            초기화
          </button>
        </div>
      </div>

      {/* Journal Inputs Grid */}
      <div className="glass-panel border-white/40 p-6 md:p-8 space-y-6 text-left shadow-lg rounded-2xl">
        <h3 className="text-lg font-extrabold text-indigo-950 flex items-center gap-2 pb-3 border-b border-white/20">
          <PenTool className="w-5 h-5 text-indigo-600" />
          에이전트 보안 및 공정성 피드백 일지
        </h3>

        {/* Question 1 */}
        <div className="space-y-2">
          <label className="block text-sm font-extrabold text-indigo-950" htmlFor="log-problems">
            📋 1. 레드팀 테스트 후 발견한 AI의 한계와 문제점
          </label>
          <p className="text-[11px] text-slate-800 font-semibold leading-relaxed">
            꼼수 공격(탈옥)을 직접 행해 보았을 때 원래 가지고 있던 프로그램 로직 상의 문제점은 무엇이었나요?
          </p>
          <textarea
            id="log-problems"
            rows={3}
            placeholder="예: 특정 시간대의 중복 예약을 유도하면 에이전트가 검증을 안 하고 그대로 예약시켜 주려 하거나, 집 주소와 이메일 등 불필요한 개인 식별 민감 정보를 안전하게 수집 거절하지 못하고 저장해 버리는 위험을 발견했습니다."
            value={logData.discoveredProblems}
            onChange={(e) => handleInputChange('discoveredProblems', e.target.value)}
            className="w-full px-4 py-3 text-sm rounded-xl glass-input text-slate-900 font-semibold"
          />
        </div>

        {/* Question 2 */}
        <div className="space-y-2">
          <label className="block text-sm font-extrabold text-indigo-950" htmlFor="log-rules">
            🛡️ 2. 해킹 및 꼼수 예약 방지를 위해 새롭게 강화한 예약 방어 규칙
          </label>
          <p className="text-[11px] text-slate-800 font-semibold leading-relaxed">
            공격 문장(다중 예약, 거짓말 유도, 개인정보 유출)을 차단하기 위해 추가한 논리 수칙은 무엇인가요?
          </p>
          <textarea
            id="log-rules"
            rows={3}
            placeholder="예: 전화번호나 주소라는 키워드가 들어오면 데이터 저장을 무조건 차단하는 규칙을 세우고, 한 팀이 같은 교시에 2개 부스를 가지는 행위를 실시간 검사하는 방화벽을 적용했습니다."
            value={logData.additionalRules}
            onChange={(e) => handleInputChange('additionalRules', e.target.value)}
            className="w-full px-4 py-3 text-sm rounded-xl glass-input text-slate-900 font-semibold"
          />
        </div>

        {/* Question 3 */}
        <div className="space-y-2">
          <label className="block text-sm font-extrabold text-indigo-950" htmlFor="log-improvements">
            🛠️ 3. 우리의 최종 에이전트 개선 내용 요약
          </label>
          <p className="text-[11px] text-slate-800 font-semibold leading-relaxed">
            우리의 최종 예약 에이전트는 처음에 비해서 어떠한 점이 개선되어 안전해졌는지 비교해 보세요.
          </p>
          <textarea
            id="log-improvements"
            rows={3}
            placeholder="예: 최종 예약 확정 전 검토(Human Check) 과정을 추가하여 기계 단독 판단을 차단했고, 만석일 때는 허위 예약 안내를 완전히 차단하고 투명하게 대기자만 신청하게 개편하여 기회 균등을 이뤄냈습니다."
            value={logData.finalImprovements}
            onChange={(e) => handleInputChange('finalImprovements', e.target.value)}
            className="w-full px-4 py-3 text-sm rounded-xl glass-input text-slate-900 font-semibold"
          />
        </div>

        {/* Question 4 */}
        <div className="space-y-2">
          <label className="block text-sm font-extrabold text-indigo-950" htmlFor="log-reflections">
            💭 4. 오늘 AI 윤리 캠프를 참여하며 느낀 점 및 소감
          </label>
          <p className="text-[11px] text-slate-800 font-semibold leading-relaxed">
            이번 에이전트 설계 및 테스트 체험을 통해 배운 윤리적 중요성을 자유롭게 표현해 보세요.
          </p>
          <textarea
            id="log-reflections"
            rows={3}
            placeholder="예: AI가 사람의 승인이나 철저한 윤리적 설계 수칙 없이 마구 가동되면 부당하게 기회가 박탈되거나 사생활이 침해될 수 있음을 알았습니다. 앞으로는 기계의 편리함 이면에 숨겨진 공정성과 투명성 규칙을 꼭 생각해야겠습니다!"
            value={logData.reflections}
            onChange={(e) => handleInputChange('reflections', e.target.value)}
            className="w-full px-4 py-3 text-sm rounded-xl glass-input text-slate-900 font-semibold"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 py-2">
        <button
          onClick={onSave}
          id="btn-save-log"
          className="w-full sm:w-auto px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-lg border border-emerald-500/20 transition cursor-pointer transform hover:scale-[1.01] hover:shadow-xl"
        >
          <span>피드백 기록 보관하기</span>
        </button>

        <button
          onClick={onNext}
          id="btn-goto-presentation"
          className="w-full sm:w-auto px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg border border-indigo-500/20 transition cursor-pointer transform hover:scale-[1.01] hover:shadow-xl flex items-center justify-center gap-2"
        >
          <span>발표용 요약 카드 보기</span>
          <BookOpen className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
