import { redirect } from 'next/navigation';

export default function Interceptor() {
    redirect('/');
}
