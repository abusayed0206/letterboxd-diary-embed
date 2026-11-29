import letterboxd, { type Diary, type Letterboxd } from 'letterboxd-api';
import diaryView from '../../views/diary';
import TEST_DATA from './test-diary.json';

const DIARY_LIMIT = 200;

export async function getHtml(username: string, test: boolean): Promise<string> {
	const entries: Letterboxd[] = test ? (TEST_DATA as Letterboxd[]) : await getRaw(username);
	const diaryEntries = entries.filter((entry): entry is Diary => entry.type === 'diary');
	return diaryView(diaryEntries.slice(0, DIARY_LIMIT));
}

export async function getRaw(username: string): Promise<Letterboxd[]> {
	return letterboxd(username);
}
