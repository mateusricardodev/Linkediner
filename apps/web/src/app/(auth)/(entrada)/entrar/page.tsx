import type { Metadata } from 'next';
import { AuthForm } from '../../auth-form';

export const metadata: Metadata = { title: 'Entrar · LinkedIner' };

/** O título, as abas e o celular ficam no layout de (entrada). */
export default function SignInPage() {
  return <AuthForm mode="sign-in" />;
}
