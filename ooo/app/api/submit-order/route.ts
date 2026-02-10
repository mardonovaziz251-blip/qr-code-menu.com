import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tableNumber, items, total, timestamp } = body;

    // Format order email content
    const orderDetails = items
      .map(
        (item: any) =>
          `${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)}`
      )
      .join("\n");

    const emailContent = `
New Order Received!

Table Number: ${tableNumber}
Time: ${timestamp}

Items:
${orderDetails}

Total: $${total.toFixed(2)}

---
This order was placed via the QR Code Menu System.
    `;

    // For development, just log the order
    console.log("[Order] New order received:", {
      tableNumber,
      itemCount: items.length,
      total,
      timestamp,
    });

    // In production, you would integrate with an email service here
    // For example, using SendGrid, Mailgun, or similar

    return NextResponse.json(
      { success: true, message: "Order received" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Order Error]", error);
    return NextResponse.json(
      { success: false, error: "Failed to process order" },
      { status: 500 }
    );
  }
}
