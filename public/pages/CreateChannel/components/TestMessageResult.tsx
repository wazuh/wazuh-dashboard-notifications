/*
 * Copyright Wazuh Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  EuiCodeBlock,
  EuiFlexGroup,
  EuiFlexItem,
  EuiIcon,
  EuiLink,
  EuiModal,
  EuiModalBody,
  EuiModalFooter,
  EuiModalHeader,
  EuiModalHeaderTitle,
  EuiSmallButton,
  EuiText,
} from '@elastic/eui';
import { i18n } from '@osd/i18n';
import React, { useState } from 'react';
import {
  getTestMessageErrorContent,
  TEST_MESSAGE_ERROR_TITLE,
} from '../../../utils/testMessageErrorToast';

export type TestMessageResultValue =
  | { status: 'success' }
  | { status: 'failure'; error: any };

interface TestMessageResultProps {
  result?: TestMessageResultValue;
  /** Shown when a failure doesn't explain itself. */
  fallbackMessage: string;
}

/**
 * Wazuh: shows the result of "Send test message" next to the form's action
 * buttons. A toast would cover the Create button and block its clicks.
 */
export function TestMessageResult({
  result,
  fallbackMessage,
}: TestMessageResultProps) {
  // The live region stays mounted so screen readers announce new results.
  return (
    <div
      role="status"
      aria-live="polite"
      data-test-subj="create-channel-test-message-result"
    >
      {result?.status === 'success' && (
        <EuiText size="s" color="success">
          <EuiFlexGroup gutterSize="xs" alignItems="center" responsive={false}>
            <EuiFlexItem grow={false}>
              <EuiIcon type="check" />
            </EuiFlexItem>
            <EuiFlexItem grow={false}>
              {i18n.translate(
                'notificationsDashboards.createChannel.testMessage.success',
                { defaultMessage: 'Test message sent.' }
              )}
            </EuiFlexItem>
          </EuiFlexGroup>
        </EuiText>
      )}
      {result?.status === 'failure' && (
        <TestMessageFailure
          error={result.error}
          fallbackMessage={fallbackMessage}
        />
      )}
    </div>
  );
}

function TestMessageFailure({
  error,
  fallbackMessage,
}: {
  error: any;
  fallbackMessage: string;
}) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const { message, details } = getTestMessageErrorContent(
    error,
    fallbackMessage
  );
  const closeDetails = () => setIsDetailsOpen(false);

  return (
    <>
      <EuiText size="s" color="danger">
        <EuiFlexGroup gutterSize="xs" responsive={false}>
          <EuiFlexItem grow={false}>
            <EuiIcon type="alert" />
          </EuiFlexItem>
          <EuiFlexItem>
            <strong>{TEST_MESSAGE_ERROR_TITLE}</strong>
            <span>
              {message}{' '}
              <EuiLink
                onClick={() => setIsDetailsOpen(true)}
                data-test-subj="create-channel-test-message-details-link"
              >
                {i18n.translate(
                  'notificationsDashboards.createChannel.testMessage.seeFullError',
                  { defaultMessage: 'See the full error' }
                )}
              </EuiLink>
            </span>
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiText>
      {isDetailsOpen && (
        <EuiModal onClose={closeDetails}>
          <EuiModalHeader>
            <EuiModalHeaderTitle>
              {TEST_MESSAGE_ERROR_TITLE}
            </EuiModalHeaderTitle>
          </EuiModalHeader>
          <EuiModalBody>
            <EuiCodeBlock
              isCopyable
              paddingSize="s"
              data-test-subj="create-channel-test-message-details"
            >
              {details}
            </EuiCodeBlock>
          </EuiModalBody>
          <EuiModalFooter>
            <EuiSmallButton onClick={closeDetails} fill>
              {i18n.translate(
                'notificationsDashboards.createChannel.testMessage.closeDetails',
                { defaultMessage: 'Close' }
              )}
            </EuiSmallButton>
          </EuiModalFooter>
        </EuiModal>
      )}
    </>
  );
}
