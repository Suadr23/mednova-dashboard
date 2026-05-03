export const dashboardData = {
  patient: "أحمد",
  sessionTime: "00:22:15",
  vrScenario: "جبال جبل شمس",
  therapistNotes: "ملاحظات المعالج: أحمد أظهر تحكماً ممتازاً في التنفس واستجابة عالية للتدريب الحركي",
  faceDetection: true,
  breaks: 1,
  engagementChart: [
    { time: "1am", value: 15, color: '#FF3B30' },
    { time: "3am", value: 25, color: '#34C759' },
    { time: "5am", value: 32, color: '#34C759' },
    { time: "7pm", value: 38, color: '#34C759' }
  ],
  painAnxietyChart: [
    { session: "ج1", pain: 8, anxiety: 6 },
    { session: "ج2", pain: 7, anxiety: 5 },
    { session: "ج3", pain: 5, anxiety: 4 },
    { session: "ج4", pain: 4, anxiety: 3 },
    { session: "ج5", pain: 2, anxiety: 1 }
  ],
  sessionEngagement: 88,
  satisfaction: 88, // %
  goalSatisfaction: 90,
  gripStrengthCurrent: 48,
  gripStrengthPrevious: 42,
  gripImprovement: 14, // %
  vrEngagementCurrent: 22,
  vrEngagementGoal: 25,
  aiCommentary: "Physical response correlates with 15% increase in VR interaction time.",
  roomReasons: {
    painRelief: true,
    rehab1: false,
    rehab2: false
  },
  vitals: {
    heartRate: 78,
    heartRatePrevious: 82,
    heartRateChange: -5, // %
    breathing: 16,
    breathingPrevious: 18,
    breathingChange: -11 // %
  },
  wellness: {
    comfort: 8,
    painLevel: 2
  }
};
