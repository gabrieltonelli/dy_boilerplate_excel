import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json({
        clientId: !!process.env.AZURE_AD_CLIENT_ID,
        clientSecret: !!process.env.AZURE_AD_CLIENT_SECRET,
        tenantId: !!process.env.AZURE_AD_TENANT_ID,
        nextAuthUrl: process.env.NEXTAUTH_URL,
        enableAuth: process.env.ENABLE_M365_AUTH,
    });
}
