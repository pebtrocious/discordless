import { getAlternatives } from '@/lib/db';
import AlternativesClient from './client';

export default function AlternativesPage() {
	return <AlternativesClient alternatives={getAlternatives()} />;
}
