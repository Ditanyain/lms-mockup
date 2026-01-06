import { NextRequest, NextResponse } from "next/server";
import { USERS } from "@/lib/users";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const user = USERS.find((u) => u.id === id);

    if (!user) {
      return NextResponse.json(
        {
          status: "error",
          message: "User not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        status: "success",
        message: "Success getting user preferences",
        data: {
          preference: user.preferences,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error getting user preferences:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}
