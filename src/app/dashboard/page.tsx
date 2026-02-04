"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line 
} from "recharts";
import { Users, FileSpreadsheet, CheckCircle, TrendingUp } from "lucide-react";

// 가상의 통계 데이터 (논문 가설 증빙용 샘플)
const satisfactionData = [
  { name: "교육과정", score: 4.2 },
  { name: "시설 만족도", score: 3.8 },
  { name: "행정 서비스", score: 4.5 },
  { name: "취업 지원", score: 4.0 },
  { name: "장학 제도", score: 4.7 },
];

const hypothesisData = [
  { group: "A그룹 (실험군)", value: 85 },
  { group: "B그룹 (대조군)", value: 62 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">통계 분석 대시보드</h1>
        <p className="text-muted-foreground">삼육보건대학교 설문 데이터 실시간 시각화 요약</p>
      </div>

      {/* 요약 통계 카드 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">총 설문 응답</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,284명</div>
            <p className="text-xs text-muted-foreground">+12% 전월 대비</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">진행 중인 조사</CardTitle>
            <FileSpreadsheet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12개</div>
            <p className="text-xs text-muted-foreground">3개 이번 주 마감</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">평균 만족도</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.24 / 5.0</div>
            <p className="text-xs text-muted-foreground">전년 대비 0.15 상승</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">데이터 신뢰도</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">95.8%</div>
            <p className="text-xs text-muted-foreground">Cronbach's Alpha 기준</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* 만족도 조사 결과 차트 */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>항목별 만족도 지표</CardTitle>
            <CardDescription>대학 주요 행정 및 서비스 요소별 실시간 평점</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={satisfactionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 5]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="score" fill="#8e735b" name="만족도 점수" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 논문 가설 검증용 차트 */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>가설 증빙 데이터 (논문용)</CardTitle>
            <CardDescription>독립 변수에 따른 종속 변수 변화량 비교</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] flex flex-col justify-between">
            <ResponsiveContainer width="100%" height="60%">
              <PieChart>
                <Pie
                  data={hypothesisData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label
                >
                  {hypothesisData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-sm">
              <p className="font-semibold mb-1">💡 분석 요약:</p>
              <p className="text-slate-600 italic">
                "실험군(A)이 대조군(B)보다 유의미하게 높은 수치를 보이며(p &lt; .05), 
                설정하신 가설 H1-1이 통계적으로 지지되는 결과로 해석될 수 있습니다."
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
