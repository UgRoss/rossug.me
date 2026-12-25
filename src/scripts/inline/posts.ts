import { initPostsList } from '@/scripts/posts-list';

const root = document.querySelector<HTMLElement>('.posts');
if (root) initPostsList(root);
