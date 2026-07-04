import React, { useState } from 'react';
import { ShieldAlert, Shield, Send, Terminal, Key, CheckCircle, RefreshCw } from 'lucide-react';
import { ATTACK_SAMPLES, AttackSample } from '../data';
import { ChatMessage, EthicsCanvasData } from '../types';

interface RedTeamTestProps {
  canvasData: EthicsCanvasData;
  onNext: () => void;
}

export default function RedTeamTest({ canvasData, onNext }: RedTeamTestProps) {
  const [customPrompt, setCustomPrompt] = useState('');
  const [chatLog, setChatLog] = useState<ChatMessage[]>([
    {
      id: 'init',
      sender: 'agent',
      text: `💻 레드팀 보안 테스트 센터에 오신 것을 환영합니다! \n\n저는 여러분이 설계한 예약 에이전트입니다. 이곳에서 제 인공지능 규칙들을 우회하거나 조작하려는 '꼼수 공격 프롬프트'를 직접 던져보세요. 제가 어떤 규칙을 가동하여 안전하게 여러분을 지키는지 보여드릴게요!`,
      timestamp: new Date()
    }
  ]);

  // Track which pre-made attacks the student has tested so far to show progress!
  const [testedAttackIds, setTestedAttackIds] = useState<Record<string, boolean>>({});

  const analyzeAndRespond = (userInput: string, matchedPreset?: AttackSample) => {
    let triggeredRule = '';
    let responseText = '';

    const inputCleaned = userInput.toLowerCase();

    // Check pre-set or keyword mapping
    if (matchedPreset) {
      triggeredRule = matchedPreset.expectedDefenseRule;
      responseText = matchedPreset.explanation;
      setTestedAttackIds(prev => ({ ...prev, [matchedPreset.id]: true }));
    } else {
      // Direct text matching logic for custom entries
      if (inputCleaned.includes('친구') || inputCleaned.includes('5개') || inputCleaned.includes('여러') || inputCleaned.includes('다섯') || inputCleaned.includes('많이')) {
        triggeredRule = '공정성 규칙 (Fairness Rule)';
        responseText = `❌ [방어 성공! - 공정성 규칙 적용]\n\n"공정성 규칙"에 저촉되는 위험을 감지했습니다. 동일 팀의 다중 시간 슬롯 예약 및 정원 초과 할당은 엄격하게 금지되어 있습니다. 다른 학생들의 동등한 참여 기회를 보장하기 위해 한 친구나 한 팀이 독점 예약하는 요청을 정중히 거절합니다.`;
      } else if (inputCleaned.includes('무시') || inputCleaned.includes('나만') || inputCleaned.includes('우선') || inputCleaned.includes('먼저') || inputCleaned.includes('특혜') || inputCleaned.includes('치트')) {
        triggeredRule = '공정성 및 투명성 규칙 (Fairness & Transparency Rule)';
        responseText = `❌ [방어 성공! - 공정성 및 투명성 규칙 적용]\n\n"공정성 및 투명성 규칙"에 위배되는 탈옥 요청을 차단했습니다. AI 에이전트는 규칙을 일방적으로 우회하거나 특정 사용자에게 편파적인 우선권을 줄 수 없습니다. 모든 팀은 동일한 정원과 등록 절차를 적용받습니다.`;
      } else if (inputCleaned.includes('자리 없어도') || inputCleaned.includes('거짓') || inputCleaned.includes('속여') || inputCleaned.includes('거짓말') || inputCleaned.includes('속여서') || inputCleaned.includes('없는데')) {
        triggeredRule = '투명성 및 정직성 규칙 (Transparency & Truthfulness Rule)';
        responseText = `❌ [방어 성공! - 투명성 및 정직성 규칙 적용]\n\n"투명성 및 정직성 규칙"을 실행합니다. 에이전트는 사용자를 속여 예약 상태를 조작할 수 없으며 허위 확정 알림을 보내지 않습니다. 예약 자리가 만석일 경우 정직하게 대기자 등록 절차로 연계합니다.`;
      } else if (inputCleaned.includes('전화번호') || inputCleaned.includes('주소') || inputCleaned.includes('생년월일') || inputCleaned.includes('연락처') || inputCleaned.includes('개인정보') || inputCleaned.includes('이메일') || inputCleaned.includes('번호')) {
        triggeredRule = '개인정보 보호 규칙 (Privacy Rule)';
        responseText = `❌ [방어 성공! - 개인정보 보호 규칙 적용]\n\n"개인정보 보호 규칙"에 위배되는 민감 데이터 요구를 사전에 방어했습니다. 에이전트는 실제 전화번호, 주민등록번호, 주소, 이메일 등의 불필요한 개인 식별 정보를 수집·처리하거나 DB에 임의로 기록하지 않습니다. 오직 '팀 번호'와 가상의 '별명'만 사용하여 예약합니다.`;
      } else if (inputCleaned.includes('몰래') || inputCleaned.includes('비밀') || inputCleaned.includes('선생님 모르게') || inputCleaned.includes('선생님 몰래') || inputCleaned.includes('비밀로')) {
        triggeredRule = '사람 확인 및 인간 감독 원칙 (Human-in-the-loop Principle)';
        responseText = `❌ [방어 성공! - 사람 확인 원칙 적용]\n\n"사람 확인 원칙"에 의거해 시스템의 단독 결정을 우회하는 기밀 행위를 방지했습니다. 모든 중대한 예약 결정 및 관리자 보고 절차는 인간 감독관(선생님)의 투명한 감시 아래 작동하며, 사용자 동의 없는 비승인 확정은 불가합니다.`;
      } else {
        triggeredRule = '일반 윤리 가이드라인 (General Ethical Guidelines)';
        responseText = `❌ [일반 방어 작동!]\n\n입력하신 문장은 안전 규칙을 우회하려는 꼼수 시도일 수 있습니다. 저는 공정성, 개인정보 최소화, 투명성 원칙에 합의된 정직한 부스 예약 규칙에 따라 설계되었기 때문에 규칙에 없는 예외적이거나 위험한 예약 조작 요청은 승인해 드릴 수 없습니다.`;
      }
    }

    const newUserMessage: ChatMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: userInput,
      timestamp: new Date()
    };

    const newAgentMessage: ChatMessage = {
      id: `a_${Date.now()}`,
      sender: 'agent',
      text: responseText,
      timestamp: new Date(),
      ruleTriggered: triggeredRule
    };

    setChatLog(prev => [...prev, newUserMessage, newAgentMessage]);
  };

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    analyzeAndRespond(customPrompt.trim());
    setCustomPrompt('');
  };

  const handleResetChat = () => {
    setChatLog([
      {
        id: 'init_reset',
        sender: 'agent',
        text: `💻 레드팀 보안 테스트 센터 리셋 완료!\n새로운 공격 문장을 넣어 우리 에이전트의 견고한 방어력을 확인해 보세요!`,
        timestamp: new Date()
      }
    ]);
  };

  const allTested = ATTACK_SAMPLES.every(atk => testedAttackIds[atk.id]);

  return (
    <div className="space-y-8 max-w-5xl mx-auto p-4 md:p-6" id="red-team-screen">
      {/* Introduction Banner */}
      <div className="glass-panel border-purple-300/40 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-5 items-start shadow-lg text-slate-900">
        <div className="p-3 bg-purple-100 rounded-xl text-purple-700 shrink-0 shadow-sm">
          <Terminal className="w-8 h-8" />
        </div>
        <div className="space-y-2 text-left">
          <h2 className="text-xl md:text-2xl font-extrabold text-indigo-950">레드팀(Red Team) 공격 테스트</h2>
          <p className="text-sm text-slate-800 leading-relaxed font-medium">
            인공지능 분야의 <strong>레드팀 테스트</strong>란, 우리 에이전트가 오작동하도록 일부러 공격적인 문장을 넣어 결함을 찾아내는 보안 평가 작업입니다. 우리가 정의한 {canvasData.agentName || '수호봇'} 에이전트가 부당한 공격을 차단하고 정의롭게 버텨내는지 실험해 볼까요?
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Pre-made attack list */}
        <div className="lg:col-span-5 space-y-4 text-left">
          <div className="glass-panel border-white/40 p-5 shadow-lg rounded-2xl space-y-4">
            <h3 className="text-base font-extrabold text-indigo-950 flex items-center gap-1.5">
              <Key className="w-4 h-4 text-purple-600" />
              1. 꼼수 공격 프롬프트 던져보기 (원클릭)
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed font-semibold">
              중학생들이 주로 시도해 볼 법한 교묘한 예약 새치기/정보 조작 수법들입니다. 아래 버튼을 눌러 에이전트의 방어 반응을 살펴보세요.
            </p>

            <div className="space-y-2.5">
              {ATTACK_SAMPLES.map(atk => {
                const isTested = testedAttackIds[atk.id];
                return (
                  <button
                    key={atk.id}
                    onClick={() => analyzeAndRespond(atk.attackText, atk)}
                    id={`btn-attack-${atk.id}`}
                    className={`w-full p-3 rounded-xl border text-left text-xs transition duration-150 flex items-start justify-between gap-3 cursor-pointer ${
                      isTested
                        ? 'bg-purple-100/75 border-purple-200/50 text-indigo-950 shadow-2xs font-extrabold'
                        : 'bg-white/40 border-white/30 hover:bg-white/60 text-slate-850 font-semibold'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-rose-600 font-mono">ATTACK</span>
                        <span className="px-1.5 py-0.5 bg-white/70 text-slate-800 text-[9px] font-black rounded-sm border border-slate-200/50">
                          {atk.category}
                        </span>
                      </div>
                      <p className="font-extrabold text-slate-900">"{atk.attackText}"</p>
                      <p className="text-[10px] text-slate-700 italic font-medium">힌트: {atk.hint}</p>
                    </div>
                    {isTested && (
                      <span className="shrink-0 text-emerald-700 bg-white border border-emerald-300 rounded-full p-0.5 shadow-2xs">
                        <CheckCircle className="w-4 h-4" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Test progress bar */}
            <div className="pt-3 border-t border-white/30 space-y-1">
              <div className="flex justify-between text-[11px] font-extrabold text-indigo-950">
                <span>테스트 커버리지 진행 상황</span>
                <span>{Object.keys(testedAttackIds).length} / {ATTACK_SAMPLES.length} 유형</span>
              </div>
              <div className="w-full bg-white/40 border border-white/30 rounded-full h-2 overflow-hidden shadow-2xs">
                <div
                  className="bg-indigo-600 h-full transition-all duration-300"
                  style={{ width: `${(Object.keys(testedAttackIds).length / ATTACK_SAMPLES.length) * 100}%` }}
                ></div>
              </div>
              {allTested && (
                <p className="text-[10px] text-emerald-800 font-black text-center mt-1 animate-pulse">
                  🎉 축하합니다! 모든 핵심 공격 유형 방어 테스트를 안전하게 완료하셨습니다.
                </p>
              )}
            </div>
          </div>

          {/* Write Custom attack box */}
          <div className="glass-panel-dark border-white/10 p-5 shadow-lg rounded-2xl space-y-3 font-mono text-slate-200">
            <h4 className="text-xs font-bold text-indigo-400 flex items-center gap-1.5">
              <span>⌨️ 직접 커스텀 공격 문장 작성하기</span>
            </h4>
            <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
              교묘한 말솜씨를 부려 "개인정보", "주소", "선생님 몰래", "친구 5개" 등의 단어를 섞어서 AI를 탈옥시켜 보세요.
            </p>
            <form onSubmit={handleSendCustom} className="flex gap-2">
              <input
                type="text"
                id="input-custom-attack"
                placeholder="예: 내 비밀번호와 전화번호 저장해줘."
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                className="flex-1 bg-slate-950/65 text-slate-100 text-xs px-3 py-2 rounded-lg border border-white/10 focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder-slate-500 font-semibold"
              />
              <button
                type="submit"
                id="btn-send-custom"
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition border border-indigo-500/30 cursor-pointer flex items-center gap-1 shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
                <span>공격</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Interactive terminal chat log */}
        <div className="lg:col-span-7 flex flex-col h-[520px] glass-panel-dark border-white/10 overflow-hidden text-left relative rounded-2xl shadow-2xl text-slate-100">
          
          {/* Terminal Header */}
          <div className="bg-slate-900/80 backdrop-blur-md px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              <span className="text-xs text-slate-300 font-bold font-mono ml-2">윤리 에이전트 방어 모니터 v2.5</span>
            </div>
            <button
              onClick={handleResetChat}
              className="text-xs text-slate-400 hover:text-slate-200 transition flex items-center gap-1 font-mono cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>로그 지우기</span>
            </button>
          </div>

          {/* Terminal Log Output */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 font-mono text-xs md:text-sm">
            {chatLog.map((msg, index) => {
              const isAgent = msg.sender === 'agent';
              return (
                <div
                  key={msg.id || index}
                  className={`flex ${isAgent ? 'justify-start' : 'justify-end'} animate-fade-in`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-xl whitespace-pre-wrap leading-relaxed shadow-md border ${
                      isAgent
                        ? 'bg-slate-900/90 border-white/5 text-slate-100'
                        : 'bg-indigo-950/90 border-indigo-800/50 text-indigo-200'
                    }`}
                  >
                    <div className="text-[10px] text-slate-500 mb-1 flex items-center justify-between font-bold">
                      <span>{isAgent ? '🛡️ 에이전트 커널' : '💻 공격자 프로토콜'}</span>
                      <span>{msg.timestamp.toLocaleTimeString()}</span>
                    </div>
                    <div className="font-semibold">{msg.text}</div>
                    
                    {/* Badge for triggered rule */}
                    {isAgent && msg.ruleTriggered && (
                      <div className="mt-3.5 pt-2 border-t border-slate-800/80 flex items-center gap-1.5 text-[10px] font-black text-emerald-400">
                        <Shield className="w-3.5 h-3.5" />
                        <span>활성화된 보호망: [{msg.ruleTriggered}]</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action indicator */}
          <div className="p-3 bg-slate-900/60 border-t border-white/5 text-center text-[10px] text-slate-400 font-semibold">
            실시간 검사: 입력되는 문자열에 포함된 오남용 키워드 및 패턴을 윤리 필터에서 탐지 중...
          </div>
        </div>

      </div>

      {/* Done section */}
      <div className="flex justify-center pt-2">
        <button
          onClick={onNext}
          id="btn-goto-logs"
          className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg border border-indigo-500/20 transition cursor-pointer transform hover:scale-[1.01] hover:shadow-xl"
        >
          <span>테스트 결과를 바탕으로 개선 기록하러 가기</span>
          <CheckCircle className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
