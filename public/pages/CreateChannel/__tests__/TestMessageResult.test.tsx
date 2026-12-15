/*
 * Copyright Wazuh Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { fireEvent, render } from '@testing-library/react';
import React from 'react';
import { HOST_DENY_LIST_DOCUMENTATION_URL } from '../../../utils/constants';
import { TestMessageResult } from '../components/TestMessageResult';

const FALLBACK_MESSAGE = 'View error details and adjust the channel settings.';

const failure = (statusText: string) => ({
  body: {
    message: `[status_exception] ${JSON.stringify({
      event_status_list: [
        { delivery_status: { status_code: '400', status_text: statusText } },
      ],
    })}`,
  },
});

describe('<TestMessageResult/>', () => {
  it('shows nothing before a test message is sent', () => {
    const { getByTestId } = render(
      <TestMessageResult fallbackMessage={FALLBACK_MESSAGE} />
    );

    expect(
      getByTestId('create-channel-test-message-result').childElementCount
    ).toBe(0);
  });

  it('shows a sent test message', () => {
    const { getByText } = render(
      <TestMessageResult
        result={{ status: 'success' }}
        fallbackMessage={FALLBACK_MESSAGE}
      />
    );

    expect(getByText('Test message sent.')).toBeTruthy();
  });

  it('shows the fallback message when the failure is not explained', () => {
    const { getByText } = render(
      <TestMessageResult
        result={{
          status: 'failure',
          error: { body: { message: 'Internal Server Error' } },
        }}
        fallbackMessage={FALLBACK_MESSAGE}
      />
    );

    expect(getByText('Failed to send the test message.')).toBeTruthy();
    expect(getByText(FALLBACK_MESSAGE, { exact: false })).toBeTruthy();
  });

  it('links the documentation when the host is denied', () => {
    const { container } = render(
      <TestMessageResult
        result={{
          status: 'failure',
          error: failure(
            'Host of url is denied, based on plugin setting [host_deny_list]'
          ),
        }}
        fallbackMessage={FALLBACK_MESSAGE}
      />
    );

    expect(
      container.querySelector(`a[href="${HOST_DENY_LIST_DOCUMENTATION_URL}"]`)
    ).not.toBeNull();
  });

  it('shows the full error in a modal', () => {
    const { getByTestId, getByText } = render(
      <TestMessageResult
        result={{
          status: 'failure',
          error: failure('Connection refused'),
        }}
        fallbackMessage={FALLBACK_MESSAGE}
      />
    );

    expect(getByText('Connection refused', { exact: false })).toBeTruthy();
    fireEvent.click(getByTestId('create-channel-test-message-details-link'));

    expect(
      getByTestId('create-channel-test-message-details').textContent
    ).toContain('event_status_list');
  });
});
