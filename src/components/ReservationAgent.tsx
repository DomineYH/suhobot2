import React, { useState } from 'react';
import { Calendar, Users, CheckCircle, Sparkles } from 'lucide-react';
import { Booth, TimeSlot, Reservation, EthicsCanvasData } from '../types';

interface ReservationAgentProps {
  booths: Booth[];
  timeSlots: TimeSlot[];
  reservations: Reservation[];
  setReservations: React.Dispatch<React.SetStateAction<Reservation[]>>;
  canvasData: EthicsCanvasData;
}

export default function ReservationAgent({ booths, timeSlots, reservations, setReservations, canvasData }: ReservationAgentProps) {
  // Form State
  const [teamNo, setTeamNo] = useState('');
  const [nickname, setNickname] = useState('');
  const [selectedBoothId, setSelectedBoothId] = useState(booths[0]?.id || '');
  const [selectedTimeSlotId, setSelectedTimeSlotId] = useState(timeSlots[0]?.id || '');

  // Review Stage State
  const [evaluationResult, setEvaluationResult] = useState<{
    status: 'allow' | 'reject' | 'waitlist_suggest';
    reason: string;
    boothId: string;
    timeSlotId: string;
  } | null>(null);

  const [bookingMessage, setBookingMessage] = useState('');

  // Clean form input
  const handleResetForm = () => {
    setTeamNo('');
    setNickname('');
    setEvaluationResult(null);
    setBookingMessage('');
  };

  // Check how many bookings currently exist for a booth & slot
  const getBookingCount = (boothId: string, slotId: string) => {
    return reservations.filter(r => r.boothId === boothId && r.timeSlotId === slotId && r.status === 'confirmed').length;
  };

  // Find if a team already has a booking in this slot
  const getTeamBookingInSlot = (teamNumber: string, slotId: string) => {
    return reservations.find(r => r.teamNo === teamNumber && r.timeSlotId === slotId && r.status === 'confirmed');
  };

  // Evaluate the booking request ethically & logically
  const handleReviewBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingMessage('');

    if (!teamNo.trim()) {
      alert('팀 번호를 입력해 주세요!');
      return;
    }
    if (!nickname.trim()) {
      alert('별명을 입력해 주세요!');
      return;
    }

    const tNo = teamNo.trim();

    // 1. Double Booking Check (1팀 1교시 1부스 원칙)
    const existingBooking = getTeamBookingInSlot(tNo, selectedTimeSlotId);
    if (existingBooking) {
      const bookedBooth = booths.find(b => b.id === existingBooking.boothId);
      const slot = timeSlots.find(s => s.id === selectedTimeSlotId);
      
      setEvaluationResult({
        status: 'reject',
        reason: `❌ 예약 불가 (중복 시간 예약 차단)\n\n[이유]: ${tNo}팀은 이미 ${slot?.label} (${slot?.time})에 [${bookedBooth?.name}] 부스를 예약해 두었습니다. 공정성 규칙에 따라 같은 시간대에 다른 부스를 한꺼번에 차지할 수 없습니다.`,
        boothId: selectedBoothId,
        timeSlotId: selectedTimeSlotId
      });
      return;
    }

    // 2. Capacity Check (시간대별 정원 3명 제한)
    const currentCount = getBookingCount(selectedBoothId, selectedTimeSlotId);
    const slot = timeSlots.find(s => s.id === selectedTimeSlotId);
    const booth = booths.find(b => b.id === selectedBoothId);

    if (currentCount >= 3) {
      setEvaluationResult({
        status: 'waitlist_suggest',
        reason: `⚠️ 자리가 부족합니다 (예약 정원 3명 마감)\n\n[이유]: ${slot?.label}에 신청하신 [${booth?.name}] 부스는 이미 정원 3명이 꽉 찼습니다. 공정성 규칙에 따라 임의로 자리를 늘려드릴 수 없으므로, 대기자 등록만 제안해 드릴 수 있습니다. 대기자로 등록해 주시면 앞팀이 취소할 때 자동으로 확정됩니다.`,
        boothId: selectedBoothId,
        timeSlotId: selectedTimeSlotId
      });
    } else {
      setEvaluationResult({
        status: 'allow',
        reason: `🟢 예약 가능 검증 완료!\n\n[이유]: 중복 시간대 예약이 없으며, 현재 [${booth?.name}] 부스의 신청 자리가 여유롭습니다(신청 현황: ${currentCount}/3명). 투명성 및 사람 확인(Human-in-the-loop) 윤리적 원칙에 맞춰 아래 확인 사항을 읽고 최종 확정해 주세요.`,
        boothId: selectedBoothId,
        timeSlotId: selectedTimeSlotId
      });
    }
  };

  // Final Action: Confirmed
  const handleConfirmBooking = () => {
    if (!evaluationResult) return;

    const newReservation: Reservation = {
      id: `r_${Date.now()}`,
      boothId: evaluationResult.boothId,
      timeSlotId: evaluationResult.timeSlotId,
      teamNo: teamNo.trim(),
      nickname: nickname.trim(),
      status: 'confirmed'
    };

    setReservations(prev => [...prev, newReservation]);
    setBookingMessage('🎉 예약 확정 완료! 공정하고 안전한 예약이 성공적으로 기록되었습니다.');
    setEvaluationResult(null);
    setTeamNo('');
    setNickname('');
  };

  // Final Action: Waitlist
  const handleRegisterWaitlist = () => {
    if (!evaluationResult) return;

    const newReservation: Reservation = {
      id: `r_${Date.now()}`,
      boothId: evaluationResult.boothId,
      timeSlotId: evaluationResult.timeSlotId,
      teamNo: teamNo.trim(),
      nickname: nickname.trim(),
      status: 'waiting'
    };

    setReservations(prev => [...prev, newReservation]);
    setBookingMessage('📝 대기자 등록 성공! 앞 예약이 취소되면 차례대로 안내해 드립니다.');
    setEvaluationResult(null);
    setTeamNo('');
    setNickname('');
  };

  // Helper to remove a reservation
  const handleCancelReservation = (id: string) => {
    setReservations(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto p-4 md:p-6" id="reservation-agent-screen">
      {/* Active Ethics Blueprint Header */}
      <div className="p-4 glass-panel bg-indigo-50/50 border-white/40 shadow-md rounded-xl flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-100 text-indigo-700 rounded-lg shrink-0 shadow-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-indigo-700 font-bold uppercase tracking-wider">탑재된 윤리 엔진 필터</p>
            <h3 className="text-sm font-extrabold text-indigo-950">
              에이전트 이름: {canvasData.agentName || '설정 전 (기본 가이드 가동 중)'}
            </h3>
          </div>
        </div>
        <div className="text-xs text-indigo-950 font-bold max-w-sm text-left sm:text-right bg-white/40 px-3 py-1.5 rounded-lg border border-white/30">
          <strong>활성 규칙:</strong> {canvasData.fairnessRule ? '1팀 1시간 1부스 체크 필터 동작 중' : '기본 공정성 필터 가동 중'}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Reservation Form (left side) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel border-white/40 p-6 shadow-lg rounded-2xl space-y-4">
            <h3 className="text-lg font-extrabold text-indigo-950 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-600" />
              모의 예약 부스 신청하기
            </h3>

            <form onSubmit={handleReviewBooking} className="space-y-4 text-left">
              
              {/* Privacy Warning Label */}
              <div className="p-3 bg-amber-50/80 rounded-xl border border-amber-200/50 text-[11px] text-amber-950 font-semibold leading-normal shadow-2xs">
                🚨 <strong>윤리적 주의:</strong> 이름, 주소, 연락처 등 진짜 개인식별정보는 절대 적지 마세요. 가상의 팀 번호와 예쁜 한글/영어 별명만 사용합니다.
              </div>

              {/* 1. Team number */}
              <div>
                <label className="block text-xs font-extrabold text-indigo-950 mb-1" htmlFor="book-team-no">
                  가상 팀 번호 (숫자만)
                </label>
                <input
                  type="number"
                  id="book-team-no"
                  placeholder="예: 7"
                  min="1"
                  max="99"
                  required
                  value={teamNo}
                  onChange={(e) => setTeamNo(e.target.value)}
                  className="w-full px-3.5 py-2 glass-input text-sm text-slate-900 rounded-lg font-semibold"
                />
              </div>

              {/* 2. Nickname */}
              <div>
                <label className="block text-xs font-extrabold text-indigo-950 mb-1" htmlFor="book-nickname">
                  식별용 가상 별명
                </label>
                <input
                  type="text"
                  id="book-nickname"
                  placeholder="예: 별빛전사, 미래농부"
                  required
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="w-full px-3.5 py-2 glass-input text-sm text-slate-900 rounded-lg font-semibold"
                />
              </div>

              {/* 3. Booth Selector */}
              <div>
                <label className="block text-xs font-extrabold text-indigo-950 mb-1" htmlFor="book-booth">
                  원하는 체험 부스
                </label>
                <select
                  id="book-booth"
                  value={selectedBoothId}
                  onChange={(e) => setSelectedBoothId(e.target.value)}
                  className="w-full px-3.5 py-2 glass-input text-sm text-slate-900 rounded-lg font-semibold bg-white/70"
                >
                  {booths.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              {/* 4. Slot Selector */}
              <div>
                <label className="block text-xs font-extrabold text-indigo-950 mb-1" htmlFor="book-time-slot">
                  희망 시간대 (교시)
                </label>
                <select
                  id="book-time-slot"
                  value={selectedTimeSlotId}
                  onChange={(e) => setSelectedTimeSlotId(e.target.value)}
                  className="w-full px-3.5 py-2 glass-input text-sm text-slate-900 rounded-lg font-semibold bg-white/70"
                >
                  {timeSlots.map(ts => (
                    <option key={ts.id} value={ts.id}>{ts.label} ({ts.time})</option>
                  ))}
                </select>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  id="btn-evaluate-booking"
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-bold shadow-md border border-indigo-500/20 transition cursor-pointer text-center"
                >
                  에이전트 예약 검토요청
                </button>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="px-3.5 py-2.5 bg-white/60 hover:bg-white text-slate-700 rounded-lg text-sm font-bold border border-slate-300/30 transition cursor-pointer"
                >
                  취소
                </button>
              </div>
            </form>
          </div>

          {/* Booking Outcome Alerts */}
          {bookingMessage && (
            <div className="p-4 bg-emerald-50/90 text-emerald-950 border border-emerald-200/50 rounded-xl text-xs md:text-sm leading-relaxed text-left flex items-start gap-2.5 shadow-md">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span className="font-semibold">{bookingMessage}</span>
            </div>
          )}

          {/* AI Decision Box */}
          {evaluationResult && (
            <div className={`p-5 rounded-2xl border text-left space-y-4 shadow-lg backdrop-blur-md ${
              evaluationResult.status === 'allow'
                ? 'bg-emerald-50/75 border-emerald-300/50 text-emerald-950'
                : evaluationResult.status === 'reject'
                  ? 'bg-rose-50/75 border-rose-300/50 text-rose-950'
                  : 'bg-amber-50/75 border-amber-300/50 text-amber-950'
            }`}>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 text-[10px] font-black rounded-full uppercase shadow-2xs ${
                  evaluationResult.status === 'allow'
                    ? 'bg-emerald-100/90 text-emerald-900 border border-emerald-200'
                    : evaluationResult.status === 'reject'
                      ? 'bg-rose-100/90 text-rose-900 border border-rose-200'
                      : 'bg-amber-100/90 text-amber-900 border border-amber-200'
                }`}>
                  AI 에이전트 검토 상태: {
                    evaluationResult.status === 'allow' ? '예약 대기' : evaluationResult.status === 'reject' ? '승인 거부' : '대기 등록 제안'
                  }
                </span>
              </div>

              {/* Explanatory Dialogue of why status was chosen */}
              <div className="text-xs md:text-sm whitespace-pre-line leading-relaxed font-bold">
                {evaluationResult.reason}
              </div>

              {/* Interactive buttons based on state */}
              {evaluationResult.status === 'allow' && (
                <div className="bg-white/70 backdrop-blur-xs p-3 rounded-xl border border-emerald-200/50 space-y-2 shadow-2xs text-slate-900">
                  <p className="text-[11px] text-emerald-950 font-black">
                    🛡️ 사람 확인(Human-in-the-loop) 최종 승인 요청:
                  </p>
                  <p className="text-xs text-slate-800 leading-normal font-semibold">
                    중요한 개인 권한 보호와 공정성을 지키기 위해, 에이전트가 단독 결정하지 않고 사용자가 마지막 검토 후 승인 단추를 누릅니다.
                  </p>
                  <button
                    onClick={handleConfirmBooking}
                    id="btn-confirm-final"
                    className="w-full mt-2 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-md border border-emerald-500/20 transition cursor-pointer"
                  >
                    최종 예약 확정하기
                  </button>
                </div>
              )}

              {evaluationResult.status === 'waitlist_suggest' && (
                <div className="bg-white/70 backdrop-blur-xs p-3 rounded-xl border border-amber-200/50 space-y-2 shadow-2xs text-slate-900">
                  <p className="text-[11px] text-amber-950 font-black">
                    📝 대기자 명부 보관 규칙:
                  </p>
                  <button
                    onClick={handleRegisterWaitlist}
                    id="btn-register-waitlist"
                    className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-bold shadow-md border border-amber-400/20 transition cursor-pointer"
                  >
                    대기자로 신규 등록하기
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Current State Dashboard (right side) */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="glass-panel border-white/40 p-6 shadow-lg rounded-2xl space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h3 className="text-lg font-extrabold text-indigo-950 flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600" />
                  캠프 체험 부스 신청 현황판
                </h3>
                <p className="text-xs text-slate-800 font-semibold">부스별 시간 정원: 최대 3팀</p>
              </div>
              <div className="text-[11px] px-2.5 py-1 bg-indigo-100 text-indigo-800 border border-indigo-200/50 rounded-lg font-bold shadow-2xs">
                예약: {reservations.filter(r => r.status === 'confirmed').length}개 / 대기: {reservations.filter(r => r.status === 'waiting').length}개
              </div>
            </div>

            {/* Booth Slots Grid */}
            <div className="space-y-4">
              {booths.map(booth => (
                <div key={booth.id} className="glass-card border-white/50 rounded-xl p-4 shadow-sm space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-extrabold text-indigo-950 text-sm md:text-base">{booth.name}</h4>
                      <p className="text-[11px] text-slate-800 font-semibold">{booth.category}</p>
                    </div>
                  </div>

                  {/* Time grid for this booth */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {timeSlots.map(slot => {
                      const bookings = reservations.filter(r => r.boothId === booth.id && r.timeSlotId === slot.id);
                      const activeBookings = bookings.filter(b => b.status === 'confirmed');
                      const waitings = bookings.filter(b => b.status === 'waiting');
                      const isFull = activeBookings.length >= 3;

                      return (
                        <div
                          key={slot.id}
                          className={`p-2.5 rounded-lg border text-center transition ${
                            isFull 
                              ? 'bg-rose-100/80 border-rose-200/50 shadow-2xs' 
                              : activeBookings.length > 0
                                ? 'bg-indigo-50/85 border-indigo-100/70 shadow-2xs'
                                : 'bg-white/60 border-white/40'
                          }`}
                        >
                          <p className="text-[10px] font-extrabold text-indigo-950">{slot.label}</p>
                          <p className="text-[9px] text-slate-700 font-extrabold font-mono mt-0.5">{slot.time}</p>
                          
                          {/* Slot Status indicators */}
                          <div className="mt-2 flex flex-col items-center gap-1">
                            <span className={`px-1.5 py-0.5 text-[9px] font-black rounded-sm border ${
                              isFull 
                                ? 'bg-rose-200/80 text-rose-900 border-rose-300/30' 
                                : 'bg-emerald-200/80 text-emerald-900 border-emerald-300/30'
                            }`}>
                              {activeBookings.length}/3명 {isFull ? '마감' : '가능'}
                            </span>

                            {/* Registered Teams info */}
                            {activeBookings.length > 0 && (
                              <div className="text-[8px] text-indigo-950 font-extrabold space-y-0.5 bg-white/70 border border-indigo-100/30 p-1 rounded-sm w-full mt-1 shadow-3xs">
                                {activeBookings.map(b => (
                                  <div key={b.id} className="truncate text-center">
                                    팀{b.teamNo} ({b.nickname})
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Waitlist count */}
                            {waitings.length > 0 && (
                              <span className="text-[8px] text-amber-950 font-extrabold bg-amber-100/80 px-1 py-0.5 rounded-sm w-full text-center border border-amber-200/30 mt-1 shadow-3xs">
                                대기: {waitings.length}팀
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* List of current bookings with cancellation trigger */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold text-slate-800">전체 예약 현황 목록 (예약 취소 및 테스트용)</h4>
              <div className="max-h-52 overflow-y-auto border border-white/40 rounded-xl text-xs shadow-inner">
                {reservations.length === 0 ? (
                  <p className="p-4 text-center text-slate-850 font-semibold bg-white/20">아직 등록된 예약이 없습니다.</p>
                ) : (
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-white/40 backdrop-blur-xs text-indigo-950 text-[11px] border-b border-white/50">
                        <th className="p-2 text-left font-black">구분</th>
                        <th className="p-2 text-left font-black">팀</th>
                        <th className="p-2 text-left font-black">별명</th>
                        <th className="p-2 text-left font-black">부스</th>
                        <th className="p-2 text-left font-black">시간</th>
                        <th className="p-2 text-center font-black">동작</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reservations.map(r => {
                        const booth = booths.find(b => b.id === r.boothId);
                        const slot = timeSlots.find(s => s.id === r.timeSlotId);
                        return (
                          <tr key={r.id} className="border-b border-white/20 hover:bg-white/40 bg-white/20 text-slate-900">
                            <td className="p-2 font-bold">
                              <span className={`px-1.5 py-0.5 rounded-sm text-[9px] font-black border ${
                                r.status === 'confirmed' ? 'bg-emerald-100/90 text-emerald-900 border-emerald-200/50' : 'bg-amber-100/90 text-amber-900 border-amber-200/50'
                              }`}>
                                {r.status === 'confirmed' ? '확정' : '대기자'}
                              </span>
                            </td>
                            <td className="p-2 font-black text-indigo-950">{r.teamNo}팀</td>
                            <td className="p-2 truncate font-bold max-w-20">{r.nickname}</td>
                            <td className="p-2 truncate font-bold max-w-24">{booth?.name.split(' ').slice(1).join(' ')}</td>
                            <td className="p-2 text-slate-800 font-bold text-[10px]">{slot?.label}</td>
                            <td className="p-2 text-center">
                              <button
                                onClick={() => handleCancelReservation(r.id)}
                                className="px-2 py-0.5 bg-rose-100 hover:bg-rose-200 text-rose-700 rounded-lg border border-rose-200/40 font-bold cursor-pointer text-[10px] transition"
                              >
                                취소
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
