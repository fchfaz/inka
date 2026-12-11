import { useCallback } from 'react';
import { msgIn, type MsgKey, type MsgParams } from '../services/messages';
import { useTranslation } from './useTranslation';

/** Translator returned by {@link useMsg}. */
export type MsgFn = (key: MsgKey, params?: MsgParams) => string;

/**
 * Returns a function that looks up a UI message in the current language.
 *
 * - `key` is a type-checked message id from `services/messages`.
 * - `params` fills `{placeholder}` tokens in the message.
 * - The returned function is memoised and only changes identity when the
 *   language changes, so it is safe to use in dependency arrays.
 *
 * Must be called inside `LanguageProvider`.
 *
 * @example
 * const msg = useMsg();
 * notify(msg('backup.corrupt'));
 */
export function useMsg(): MsgFn {
  const { language } = useTranslation();
  return useCallback<MsgFn>((key, params) => msgIn(language, key, params), [language]);
}
