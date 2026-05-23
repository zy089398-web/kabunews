import { initializeApp, getApps } from 'firebase/app';
import { getFunctions } from 'firebase/functions';

/**
 * Firebase設定
 * Firebaseコンソール → プロジェクト設定 → マイアプリ → SDK設定と構成
 * から取得した値を .env.local に記載して差し替えること。
 *
 * .env.local に以下を追加:
 *   NEXT_PUBLIC_FIREBASE_API_KEY=xxx
 *   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
 *   NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
 *   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx
 *   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
 *   NEXT_PUBLIC_FIREBASE_APP_ID=xxx
 */
const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY            ?? '',
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN        ?? '',
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID         ?? '',
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET     ?? '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID              ?? '',
};

// SSR対策: 多重初期化を防ぐ
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApps()[0];

export const functions = getFunctions(app, 'asia-northeast1');
