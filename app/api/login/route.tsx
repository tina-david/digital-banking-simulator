import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    const consumerkey = process.env.OBP_CONSUMER_KEY;
    const baseUrl = process.env.OBP_API_BASE_URL;
    console.log("Consumer Key:", consumerkey);
    console.log("Base URL:", baseUrl);
    const authHeader = `DirectLogin username="${email}",password="${password}",consumer_key="${consumerkey}"`;
    console.log("Constructed Auth Header:", authHeader);
    const obpResponse = await axios.post(
      `${baseUrl}/my/logins/direct`,
      {},
      {
        headers: {
          Authorization: authHeader,
          "Content-Type": "application/json",
        },
      },
    );

    const token = obpResponse.data.token;

    return NextResponse.json({
      success: true,
      token: token,
      message: "ورود با موفقیت انجام شد",
    });
  } catch (error: unknown) {
    console.error("API Login Error:", error);
    if (axios.isAxiosError(error) && error.response) {
              console.error("Axios error response:", error.response?.data);

      return NextResponse.json(
        {
          success: false,
          message: "ایمیل یا رمز عبور در سیستم بانک اشتباه است!",
        },
        { status: error.response.status },
      );
    }

    return NextResponse.json(
      { success: false, message: "خطایی در سرور رخ داده است." },
      { status: 500 },
    );
  }
}
