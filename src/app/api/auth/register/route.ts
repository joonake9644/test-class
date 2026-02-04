import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { email, password, name, schoolId, role } = await req.json();

    if (!email || !password || !name || !schoolId) {
      return NextResponse.json(
        { message: "필수 정보가 누락되었습니다." },
        { status: 400 }
      );
    }

    // 이메일 중복 확인
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "이미 가입된 이메일입니다." },
        { status: 400 }
      );
    }

    // 학번/사번 중복 확인
    const existingSchoolId = await prisma.user.findUnique({
      where: { schoolId },
    });

    if (existingSchoolId) {
      return NextResponse.json(
        { message: "이미 등록된 학번/사번입니다." },
        { status: 400 }
      );
    }

    // 비밀번호 해싱
    const hashedPassword = await bcrypt.hash(password, 10);

    // 사용자 생성 (기본 상태는 PENDING)
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        schoolId,
        role,
        status: "PENDING",
      },
    });

    return NextResponse.json(
      { message: "회원가입 요청 성공", userId: user.id },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("REGISTER_ERROR:", error);
    return NextResponse.json(
      { message: "회원가입 처리 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
