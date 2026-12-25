import { initNotesList } from '../notes-list';

const root = document.querySelector<HTMLElement>('.notes-search');
if (root) initNotesList(root);
