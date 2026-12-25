import type {
  Consultant,
  BlogPost,
  FinancialTransaction,
  User,
} from '../types.js';

import {
  VIRTUAL_CONSULTANTS_MAPPED,
} from './virtualProfiles.js';
import { getDailyBlogPosts } from './blogData.js';

export const INITIAL_CONSULTANTS: Consultant[] = [
  ...VIRTUAL_CONSULTANTS_MAPPED,
];

export const INITIAL_BLOG_POSTS: BlogPost[] = getDailyBlogPosts();
