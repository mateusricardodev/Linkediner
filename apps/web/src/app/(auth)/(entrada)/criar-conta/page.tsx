import type { Metadata } from 'next';
import { AuthForm } from '../../auth-form';

export const metadata: Metadata = { title: 'Criar conta · LinkedIner' };

/** O título, as abas e o celular ficam no layout de (entrada). */
export default function SignUpPage() {
  return <AuthForm mode="sign-up" />;
}
