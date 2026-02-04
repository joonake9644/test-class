"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="border-bottom bg-white py-4 px-6 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-xl font-bold text-primary">
          SHU-VMS <span className="text-xs font-normal text-slate-500">삼육보건대학교</span>
        </Link>
        <div className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="/surveys" className="hover:text-primary">조사 목록</Link>
          <Link href="/surveys/new" className="hover:text-primary">조사 계획</Link>
          <Link href="/analytics" className="hover:text-primary">통계 분석</Link>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        {session ? (
          <>
            <span className="text-sm text-slate-600">
              <b>{session.user?.name}</b>님 ({session.user?.role})
            </span>
            <Button variant="outline" size="sm" onClick={() => signOut()}>로그아웃</Button>
          </>
        ) : (
          <>
            <Link href="/auth/login">
              <Button variant="ghost" size="sm">로그인</Button>
            </Link>
            <Link href="/auth/register">
              <Button size="sm">회원가입</Button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
