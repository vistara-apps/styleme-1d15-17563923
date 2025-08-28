
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { amount, styleId, userAddress } = await request.json();

    // Mock payment processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    const transactionId = `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    return NextResponse.json({
      success: true,
      transactionId,
      amount,
      currency: 'USDC',
      status: 'confirmed',
    });
  } catch (error) {
    console.error('Payment processing error:', error);
    return NextResponse.json(
      { success: false, error: 'Payment failed' },
      { status: 500 }
    );
  }
}
