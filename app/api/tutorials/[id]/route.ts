import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const TUTORIALS_DIR = path.join(process.cwd(), "tutorials");

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const filePath = path.join(TUTORIALS_DIR, `${id}.mdx`);

    try {
      await fs.access(filePath);
    } catch {
      return NextResponse.json(
        {
          status: "error",
          message: "Tutorial not found",
        },
        { status: 404 }
      );
    }

    const content = await fs.readFile(filePath, "utf-8");

    return NextResponse.json(
      {
        status: "success",
        message: "Success getting tutorial",
        data: {
          content: content,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error reading tutorial:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}
