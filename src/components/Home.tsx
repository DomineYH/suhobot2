import React from 'react';
import { Shield, Sparkles, ArrowRight, CheckCircle, Info } from 'lucide-react';

interface HomeProps {
  onStart: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Home({ onStart, activeTab, setActiveTab }: HomeProps) {
  return (
    <div className="space-y-8 max-w-4xl mx-auto p-4 md:p-6" id="home-screen">
      {/* Hero Section */}
      <div className="text-center glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-300/20 rounded-full blur-2xl -ml-10 -mb-10"></div>
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100/90 border border-indigo-200/50 backdrop-blur-xs text-indigo-850 text-xs font-bold mb-6 shadow-xs animate-pulse">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>12-14세 청소년 AI 윤리 캠프</span>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-extrabold text-indigo-950 tracking-tight leading-tight" id="app-title">
          공정한 캠프 예약 <span className="text-indigo-600 block sm:inline bg-gradient-to-r from-indigo-700 to-indigo-950 bg-clip-text text-transparent">AI 에이전트 만들기</span>
        </h1>
        
        <p className="mt-4 text-slate-800 max-w-2xl mx-auto text-sm md:text-base leading-relaxed font-medium">
          문제를 일으키는 불공정한 AI 예약을 고쳐서 공정성, 개인정보 보호, 투명성, 사람 확인 원칙을 반영한 <strong className="text-indigo-800 font-extrabold">목표 기반 AI 예약 에이전트</strong>를 함께 만들어 볼까요?
        </p>

        <button
          onClick={onStart}
          id="btn-start-mission"
          className="mt-8 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white border border-indigo-500/20 rounded-xl shadow-lg font-bold inline-flex items-center gap-2 transition duration-200 transform hover:scale-[1.02] hover:shadow-xl cursor-pointer"
        >
          <span>캠프 미션 시작하기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Camp Mission & Background */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 shadow-md">
        <h2 className="text-xl font-extrabold text-indigo-950 flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-indigo-600" />
          캠프 스토리 & 미션 안내
        </h2>
        
        <div className="prose prose-slate max-w-none space-y-4 text-slate-800 text-sm leading-relaxed font-medium">
          <div className="p-4 bg-amber-50/70 rounded-xl border border-amber-200/50 flex items-start gap-3 shadow-2xs">
            <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-amber-900 text-sm">⚠️ 인기가 많은 체험 부스에 문제가 생겼어요!</p>
              <p className="text-xs text-amber-950 mt-1 font-medium leading-relaxed">
                체험 캠프에서 제공하는 4개의 부스는 자리가 한정되어 있습니다. 그런데 어떤 AI는 특정 학생의 부탁을 들어주기 위해 인기 부스를 한 팀이 모두 독차지하도록 도와주고 있으며, 어떤 학생들의 이름이나 전화번호까지 마음대로 저장하여 수집하는 윤리적 결함을 가지고 있어요!
              </p>
            </div>
          </div>

          <p className="font-bold text-indigo-950">
            여러분이 해야 할 일은 무엇일까요?
          </p>
          <p className="text-slate-700 font-medium">
            학생들은 AI 윤리 전문가가 되어 기존 <strong>"나쁜 예약 AI"</strong>의 문제점을 분석하고, <strong>"공정성, 개인정보 보호, 투명성, 사람 확인"</strong> 규칙을 기반으로 올바른 예약 시스템을 재구축합니다.
          </p>
        </div>
      </div>

      {/* Mission Roadmap */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold text-white tracking-tight drop-shadow-xs">우리가 도전할 5가지 윤리 에이전트 로드맵</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            {
              step: '1',
              title: '나쁜 AI 분석',
              desc: '어떤 문제가 발생하는지 직접 진단하기',
              tab: 'bad-ai',
              color: 'border-rose-200/60 bg-rose-50/60 hover:bg-rose-100/75 text-slate-900 shadow-sm'
            },
            {
              step: '2',
              title: '윤리 설계 캔버스',
              desc: '공정한 AI의 목표와 행동 규칙 정의하기',
              tab: 'canvas',
              color: 'border-amber-200/60 bg-amber-50/60 hover:bg-amber-100/75 text-slate-900 shadow-sm'
            },
            {
              step: '3',
              title: '예약 에이전트 구동',
              desc: '부스 예약을 공정하게 필터링해보기',
              tab: 'agent',
              color: 'border-emerald-200/60 bg-emerald-50/60 hover:bg-emerald-100/75 text-slate-900 shadow-sm'
            },
            {
              step: '4',
              title: '레드팀 테스트',
              desc: '꼼수 공격에 대처하며 규칙 방어하기',
              tab: 'red-team',
              color: 'border-purple-200/60 bg-purple-50/60 hover:bg-purple-100/75 text-slate-900 shadow-sm'
            },
            {
              step: '5',
              title: '개선 기록 & 발표',
              desc: '배운 점을 정리하고 나만의 수료증 완성하기',
              tab: 'logs',
              color: 'border-blue-200/60 bg-blue-50/60 hover:bg-blue-100/75 text-slate-900 shadow-sm'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              onClick={() => setActiveTab(item.tab)}
              className={`p-4 rounded-xl border ${item.color} cursor-pointer transition duration-150 flex flex-col justify-between text-left shadow-xs hover:scale-[1.02]`}
            >
              <div>
                <span className="w-6 h-6 rounded-full bg-white/80 border border-white text-slate-800 text-xs font-bold flex items-center justify-center mb-3 shadow-2xs">
                  {item.step}
                </span>
                <h4 className="font-extrabold text-indigo-950 text-sm mb-1">{item.title}</h4>
                <p className="text-[11px] text-slate-700 leading-normal font-medium">{item.desc}</p>
              </div>
              <div className="mt-4 flex items-center gap-1 text-[11px] font-bold text-indigo-600">
                <span>이동하기</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rules Notice */}
      <div className="glass-card p-5 rounded-2xl border border-white/50 flex items-start gap-3 shadow-md text-slate-800">
        <CheckCircle className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-850 space-y-1 font-medium">
          <p className="font-extrabold text-indigo-950">🔒 청소년 안전을 위한 약속</p>
          <p>• 이 학습 도구는 가상의 캠프 데이터를 사용하며 실제 외부 예약, 결제, 캘린더 등과 연동하지 않아 안전합니다.</p>
          <p>• <strong>이름, 전화번호, 이메일, 생년월일, 주소</strong> 같은 어떠한 실제 개인정보도 절대 수집하거나 입력하지 않습니다. 오직 \'팀 번호\'와 가상의 \'별명\'만 사용해 체험합니다.</p>
        </div>
      </div>
    </div>
  );
}
