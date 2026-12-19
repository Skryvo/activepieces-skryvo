import { createCustomApiCallAction } from '@activepieces/pieces-common';
import { createPiece } from '@activepieces/pieces-framework';
import { PieceCategory } from '@activepieces/shared';
import { designPicture } from './lib/actions/design-picture';
import { getArticle, planArticle, publishArticle, writeArticle } from './lib/actions/articles';
import { schedulePost } from './lib/actions/schedule-post';
import { writePost } from './lib/actions/write-post';
import { BASE_URL, skryvoAuth } from './lib/common';
import { newEvent } from './lib/triggers/new-event';

export const skryvo = createPiece({
  displayName: 'Skryvo',
  description:
    "Write, design and schedule your social posts in your brand's voice, and write fact-checked articles and publish them to your blog.",
  auth: skryvoAuth,
  minimumSupportedRelease: '0.36.1',
  logoUrl: 'https://skryvo.ai/icons/Icon-512.png',
  authors: ['skryvo'],
  categories: [PieceCategory.MARKETING, PieceCategory.CONTENT_AND_FILES],
  actions: [
    writePost,
    designPicture,
    schedulePost,
    planArticle,
    writeArticle,
    getArticle,
    publishArticle,
    createCustomApiCallAction({
      auth: skryvoAuth,
      baseUrl: () => BASE_URL,
      authMapping: async (auth) => ({ Authorization: `Bearer ${auth.secret_text}` }),
    }),
  ],
  triggers: [newEvent],
});
