/*
 * Copyright Wazuh Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { EuiLink } from '@elastic/eui';
import { i18n } from '@osd/i18n';
import React, { ReactNode } from 'react';
import { CoreStart } from '../../../../src/core/public';
import { getTestMessageError } from './helpers';

export const TEST_MESSAGE_ERROR_TITLE = 'Failed to send the test message.';

export interface TestMessageErrorContent {
  /** The error kept for "See the full error". */
  error: any;
  /** Why the test message failed, with a documentation link when one helps. */
  message: ReactNode;
  /** The raw response shown by "See the full error". */
  details: string;
}

/**
 * Wazuh: explains why a test message failed. A failure with a documented fix
 * links that documentation in the message; the details keep the raw response.
 *
 * @param fallbackMessage shown when the failure doesn't explain itself
 */
export function getTestMessageErrorContent(
  error: any,
  fallbackMessage: string
): TestMessageErrorContent {
  const testMessageError = getTestMessageError(error);
  const message = testMessageError?.documentationUrl ? (
    <>
      {testMessageError.message}{' '}
      <EuiLink
        href={testMessageError.documentationUrl}
        target="_blank"
        external
      >
        {i18n.translate(
          'notificationsDashboards.testMessage.documentationLink',
          { defaultMessage: 'Learn how to allow the host' }
        )}
      </EuiLink>
    </>
  ) : (
    testMessageError?.message || fallbackMessage
  );
  const shownError = testMessageError || error?.body || error;

  return { error: shownError, message, details: getErrorDetails(shownError) };
}

function getErrorDetails(error: any): string {
  if (typeof error === 'string') return error;
  if (typeof error?.stack === 'string') return error.stack;
  if (typeof error?.message === 'string') return error.message;
  try {
    return JSON.stringify(error, null, 2) ?? String(error);
  } catch {
    return String(error);
  }
}

/**
 * Wazuh: shows why a test message failed in an error toast. "See the full
 * error" keeps the raw response.
 *
 * @param fallbackMessage shown when the failure doesn't explain itself
 */
export function showTestMessageError(
  toasts: CoreStart['notifications']['toasts'],
  error: any,
  fallbackMessage: string
) {
  const content = getTestMessageErrorContent(error, fallbackMessage);

  toasts.addError(content.error, {
    title: TEST_MESSAGE_ERROR_TITLE,
    // The error toast renders its message as a React node, although it is
    // typed as a string.
    toastMessage: content.message as string,
  });
}
