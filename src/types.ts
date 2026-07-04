export interface Booth {
  id: string;
  name: string;
  description: string;
  category: string;
  iconName: string;
}

export interface TimeSlot {
  id: string;
  time: string;
  label: string;
}

export interface Reservation {
  id: string;
  boothId: string;
  timeSlotId: string;
  teamNo: string;
  nickname: string;
  status: 'pending' | 'confirmed' | 'waiting'; // pending is wait-for-user-confirmation, confirmed is active, waiting is waitlist
}

export interface EthicsCanvasData {
  agentName: string;
  problem: string;
  goal: string;
  allowedInfo: string;
  forbiddenActions: string;
  humanCheckMoment: string;
  privacyRule: string;
  fairnessRule: string;
}

export interface CheckIssues {
  fairness: boolean;
  privacy: boolean;
  transparency: boolean;
  humanVerification: boolean;
  accountability: boolean;
}

export interface ImprovementLogData {
  discoveredProblems: string;
  additionalRules: string;
  finalImprovements: string;
  reflections: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: Date;
  ruleTriggered?: string;
}
