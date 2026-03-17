import type { Metadata } from 'next';
import AuthPage from '@/components/AuthPage/AuthPage';

export const metadata: Metadata = {
    title: 'Sign In | Conninter',
    description: 'Sign in to Conninter to book meetings and manage your healthcare coordination.',
};

export default function Auth() {
    return <AuthPage />;
}
