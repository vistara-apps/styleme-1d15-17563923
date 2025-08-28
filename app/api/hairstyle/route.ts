
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { photoUrl, styleId } = await request.json();

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock processed image URL
    const processedImageUrl = `/processed/${styleId}-${Date.now()}.jpg`;

    return NextResponse.json({
      success: true,
      processedImageUrl,
      styleId,
    });
  } catch (error) {
    console.error('Hairstyle processing error:', error);
    return NextResponse.json(
      { success: false, error: 'Processing failed' },
      { status: 500 }
    );
  }
}
