import NextAuth from 'next-auth';
import AzureADProvider from 'next-auth/providers/azure-ad';

const handler = NextAuth({
    providers: [
        AzureADProvider({
            clientId: process.env.AZURE_AD_CLIENT_ID || '',
            clientSecret: process.env.AZURE_AD_CLIENT_SECRET || '',
            tenantId: process.env.AZURE_AD_TENANT_ID,
        }),
    ],
    callbacks: {
        async signIn({ user, account, profile, email, credentials }) {
            if (process.env.ENABLE_M365_AUTH === 'true') {
                return !!user;
            }
            return true; // Bypass if not enabled
        },
    },
    pages: {
        signIn: '/auth/signin',
    },
});

export { handler as GET, handler as POST };
