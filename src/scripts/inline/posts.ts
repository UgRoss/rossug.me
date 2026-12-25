import { initPostsList } from '../posts-list';

const root = document.querySelector<HTMLElement>('.posts');
if (root) initPostsList(root);
