import { NextResponse } from "next/server";
import connectToDB from "@/lib/db";
import User from "@/models/User";
import ExcelJS from "exceljs";

export async function GET() {
    try {
        await connectToDB();
        const users = await User.find();

        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet("Users");

        worksheet.columns = [
            { header: "Name", key: "name", width: 20 },
            { header: "Email", key: "email", width: 25 },
            { header: "Phone", key: "phone", width: 15 },
        ];

        users.forEach(user => worksheet.addRow(user));

        const buffer = await workbook.xlsx.writeBuffer();
        return new Response(buffer, {
            headers: {
                "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                "Content-Disposition": "attachment; filename=users.xlsx",
            },
        });
    } catch (error) {
        console.error("Export Error:", error);
        return NextResponse.json({ error: "Failed to export users" }, { status: 500 });
    }
}
