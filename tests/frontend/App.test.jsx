import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../../src/App.jsx';

const ANALYTICS_MESSAGE =
  '[Analytics] User interacted with Game Waitlist CRUD API with Route Parameters';

const INITIAL_ENTRIES = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    platform: 'PC',
    createdAt: '2026-12-20T10:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    name: 'Grace Hopper',
    email: 'grace@example.com',
    platform: 'PlayStation',
    createdAt: '2026-12-21T14:30:00.000Z',
  },
];

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function createDeferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function mockFetchSequence(handler) {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(handler);
}

describe('Game Waitlist Dashboard Frontend', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('displays the waitlist management interface with heading, stats, controls, and entries', async () => {
    mockFetchSequence(async () =>
      jsonResponse({
        success: true,
        data: INITIAL_ENTRIES,
        message: 'Waitlist entries retrieved successfully',
      })
    );

    const { container } = render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /game waitlist/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add entry/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/search/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/platform/i)).toBeInTheDocument();

    expect((await screen.findAllByText('Ada Lovelace')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('grace@example.com').length).toBeGreaterThan(0);
    expect(screen.getAllByText('PlayStation').length).toBeGreaterThan(0);

    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });

  it('displays an accessible loading indicator during initial async fetch', async () => {
    const deferred = createDeferred();
    mockFetchSequence(() => deferred.promise);

    render(<App />);

    expect(screen.getByRole('status')).toBeInTheDocument();

    deferred.resolve(
      jsonResponse({
        success: true,
        data: INITIAL_ENTRIES,
        message: 'Waitlist entries retrieved successfully',
      })
    );

    expect((await screen.findAllByText('Ada Lovelace')).length).toBeGreaterThan(0);
    expect(screen.queryByText(/loading waitlist/i)).not.toBeInTheDocument();
  });

  it('displays a friendly empty state when no waitlist entries exist', async () => {
    mockFetchSequence(async () =>
      jsonResponse({
        success: true,
        data: [],
        message: 'Waitlist entries retrieved successfully',
      })
    );

    const { container } = render(<App />);

    expect(await screen.findByText(/no waitlist entries yet/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add first entry|add entry/i })).toBeInTheDocument();

    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });

  it('displays a helpful empty state when search/filter returns no matches', async () => {
    const user = userEvent.setup();
    mockFetchSequence(async () =>
      jsonResponse({
        success: true,
        data: INITIAL_ENTRIES,
        message: 'Waitlist entries retrieved successfully',
      })
    );

    render(<App />);
    await screen.findAllByText('Ada Lovelace');

    await user.type(screen.getByLabelText(/search/i), 'zzz-no-match');

    expect(await screen.findByText(/no matching entries/i)).toBeInTheDocument();
  });

  it('handles API errors, network errors, and malformed responses without blank screens', async () => {
    mockFetchSequence(async () =>
      jsonResponse(
        {
          success: false,
          error: {
            code: 'INTERNAL_ERROR',
            message: 'Unable to load waitlist entries right now.',
          },
        },
        500
      )
    );

    const { unmount } = render(<App />);
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/unable to load waitlist entries/i);
    expect(screen.getByRole('heading', { level: 1, name: /game waitlist/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /retry|try again/i })).toBeInTheDocument();
    unmount();

    mockFetchSequence(async () => {
      throw new TypeError('Failed to fetch');
    });
    const second = render(<App />);
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /game waitlist/i })).toBeInTheDocument();
    second.unmount();

    mockFetchSequence(
      async () =>
        new Response('<html>not-json</html>', {
          status: 200,
          headers: { 'Content-Type': 'text/html' },
        })
    );
    render(<App />);
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /game waitlist/i })).toBeInTheDocument();
  });

  it('validates form fields, highlights invalid fields, and blocks invalid submissions', async () => {
    const user = userEvent.setup();
    const fetchSpy = mockFetchSequence(async () =>
      jsonResponse({
        success: true,
        data: INITIAL_ENTRIES,
        message: 'Waitlist entries retrieved successfully',
      })
    );
    const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

    render(<App />);
    await screen.findAllByText('Ada Lovelace');

    await user.click(screen.getByRole('button', { name: /add entry/i }));
    const dialog = screen.getByRole('dialog');
    const nameInput = within(dialog).getByLabelText(/name/i);
    const emailInput = within(dialog).getByLabelText(/email/i);

    await user.click(within(dialog).getByRole('button', { name: /save entry|add to waitlist|create entry/i }));

    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    expect(nameInput).toHaveAttribute('aria-describedby');
    expect(emailInput).toHaveAttribute('aria-describedby');
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(infoSpy).not.toHaveBeenCalled();

    await user.type(nameInput, 'Linus Torvalds');
    await user.type(emailInput, 'not-a-valid-email');
    await user.click(within(dialog).getByRole('button', { name: /save entry|add to waitlist|create entry/i }));

    expect(nameInput).not.toHaveAttribute('aria-invalid', 'true');
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    expect(within(dialog).getByText(/valid email/i)).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('creates a new entry, sanitizes XSS input before submission, prevents duplicate submits, and logs analytics without PII', async () => {
    const user = userEvent.setup();
    const postDeferred = createDeferred();
    let postBody = null;

    const fetchSpy = mockFetchSequence(async (url, options = {}) => {
      if (options.method === 'POST') {
        postBody = JSON.parse(options.body);
        return postDeferred.promise;
      }
      return jsonResponse({
        success: true,
        data: INITIAL_ENTRIES,
        message: 'Waitlist entries retrieved successfully',
      });
    });
    const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

    render(<App />);
    await screen.findAllByText('Ada Lovelace');

    await user.click(screen.getByRole('button', { name: /add entry/i }));
    const dialog = screen.getByRole('dialog');

    await user.type(within(dialog).getByLabelText(/name/i), '<script>alert(1)</script>Nova Prime');
    await user.type(within(dialog).getByLabelText(/email/i), 'nova@example.com');
    await user.selectOptions(within(dialog).getByLabelText(/platform/i), 'Xbox');

    const submitButton = within(dialog).getByRole('button', {
      name: /save entry|add to waitlist|create entry/i,
    });
    await user.click(submitButton);

    await waitFor(() => {
      expect(submitButton).toBeDisabled();
    });
    await user.click(submitButton);

    const postCalls = fetchSpy.mock.calls.filter(([, opts]) => opts?.method === 'POST');
    expect(postCalls).toHaveLength(1);
    expect(postBody).toEqual({
      name: 'Nova Prime',
      email: 'nova@example.com',
      platform: 'Xbox',
    });

    postDeferred.resolve(
      jsonResponse(
        {
          success: true,
          data: {
            id: '33333333-3333-4333-8333-333333333333',
            name: 'Nova Prime',
            email: 'nova@example.com',
            platform: 'Xbox',
            createdAt: '2026-12-22T09:00:00.000Z',
          },
          message: 'Waitlist entry created successfully',
        },
        201
      )
    );

    expect((await screen.findAllByText('Nova Prime')).length).toBeGreaterThan(0);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(infoSpy).toHaveBeenCalledWith(ANALYTICS_MESSAGE);

    const allAnalyticsLogs = infoSpy.mock.calls.flat().join(' ');
    expect(allAnalyticsLogs).not.toContain('Nova Prime');
    expect(allAnalyticsLogs).not.toContain('nova@example.com');
  });

  it('edits an existing entry via PUT /api/waitlist/:id and logs analytics without PII', async () => {
    const user = userEvent.setup();
    let putUrl = null;
    let putBody = null;

    mockFetchSequence(async (url, options = {}) => {
      if (options.method === 'PUT') {
        putUrl = String(url);
        putBody = JSON.parse(options.body);
        return jsonResponse({
          success: true,
          data: {
            ...INITIAL_ENTRIES[0],
            name: 'Ada Byron',
            platform: 'Nintendo Switch',
          },
          message: 'Waitlist entry updated successfully',
        });
      }
      return jsonResponse({
        success: true,
        data: INITIAL_ENTRIES,
        message: 'Waitlist entries retrieved successfully',
      });
    });
    const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

    render(<App />);
    await screen.findAllByText('Ada Lovelace');

    await user.click(screen.getAllByRole('button', { name: /edit ada lovelace/i })[0]);
    const dialog = screen.getByRole('dialog');
    const nameInput = within(dialog).getByLabelText(/name/i);
    expect(nameInput).toHaveValue('Ada Lovelace');

    await user.clear(nameInput);
    await user.type(nameInput, 'Ada Byron');
    await user.selectOptions(within(dialog).getByLabelText(/platform/i), 'Nintendo Switch');
    await user.click(within(dialog).getByRole('button', { name: /save changes|save entry|update entry/i }));

    expect((await screen.findAllByText('Ada Byron')).length).toBeGreaterThan(0);
    expect(putUrl).toContain(`/api/waitlist/${INITIAL_ENTRIES[0].id}`);
    expect(putBody).toEqual({
      name: 'Ada Byron',
      email: 'ada@example.com',
      platform: 'Nintendo Switch',
    });
    expect(infoSpy).toHaveBeenCalledWith(ANALYTICS_MESSAGE);
    expect(infoSpy.mock.calls.flat().join(' ')).not.toContain('ada@example.com');
  });

  it('deletes an existing entry only after user confirmation and logs analytics without PII', async () => {
    const user = userEvent.setup();
    let deleteUrl = null;

    const fetchSpy = mockFetchSequence(async (url, options = {}) => {
      if (options.method === 'DELETE') {
        deleteUrl = String(url);
        return jsonResponse({
          success: true,
          data: { id: INITIAL_ENTRIES[1].id },
          message: 'Waitlist entry deleted successfully',
        });
      }
      return jsonResponse({
        success: true,
        data: INITIAL_ENTRIES,
        message: 'Waitlist entries retrieved successfully',
      });
    });
    const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

    render(<App />);
    await screen.findAllByText('Grace Hopper');

    await user.click(screen.getAllByRole('button', { name: /delete grace hopper/i })[0]);
    const confirmDialog = screen.getByRole('alertdialog');
    expect(confirmDialog).toHaveTextContent(/grace hopper/i);

    await user.click(within(confirmDialog).getByRole('button', { name: /cancel/i }));
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(fetchSpy.mock.calls.filter(([, opts]) => opts?.method === 'DELETE')).toHaveLength(0);
    expect(screen.getAllByText('Grace Hopper').length).toBeGreaterThan(0);

    await user.click(screen.getAllByRole('button', { name: /delete grace hopper/i })[0]);
    const secondDialog = screen.getByRole('alertdialog');
    await user.click(within(secondDialog).getByRole('button', { name: /delete entry|confirm delete/i }));

    await waitFor(() => {
      expect(screen.queryByText('Grace Hopper')).not.toBeInTheDocument();
    });
    expect(deleteUrl).toContain(`/api/waitlist/${INITIAL_ENTRIES[1].id}`);
    expect(infoSpy).toHaveBeenCalledWith(ANALYTICS_MESSAGE);
    expect(infoSpy.mock.calls.flat().join(' ')).not.toContain('Grace Hopper');
  });

  it('fetches and displays individual entry details using GET /api/waitlist/:id', async () => {
    const user = userEvent.setup();
    const fetchSpy = mockFetchSequence(async (url) => {
      if (String(url).includes(INITIAL_ENTRIES[0].id)) {
        return jsonResponse({
          success: true,
          data: INITIAL_ENTRIES[0],
          message: 'Waitlist entry retrieved successfully',
        });
      }
      return jsonResponse({
        success: true,
        data: INITIAL_ENTRIES,
        message: 'Waitlist entries retrieved successfully',
      });
    });

    render(<App />);
    await screen.findAllByText('Ada Lovelace');

    await user.click(screen.getAllByRole('button', { name: /view ada lovelace/i })[0]);
    const detailDialog = await screen.findByRole('dialog');
    expect(detailDialog).toHaveTextContent(INITIAL_ENTRIES[0].id);
    expect(detailDialog).toHaveTextContent('ada@example.com');
    expect(
      fetchSpy.mock.calls.some(([url]) => String(url).includes(`/api/waitlist/${INITIAL_ENTRIES[0].id}`))
    ).toBe(true);
  });

  it('keeps existing state intact and displays an error message when a mutation API call fails', async () => {
    const user = userEvent.setup();
    mockFetchSequence(async (url, options = {}) => {
      if (options.method === 'POST') {
        return jsonResponse(
          {
            success: false,
            error: {
              code: 'CONFLICT',
              message: 'An entry with this email already exists.',
            },
          },
          409
        );
      }
      return jsonResponse({
        success: true,
        data: INITIAL_ENTRIES,
        message: 'Waitlist entries retrieved successfully',
      });
    });
    const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

    render(<App />);
    await screen.findAllByText('Ada Lovelace');

    await user.click(screen.getByRole('button', { name: /add entry/i }));
    const dialog = screen.getByRole('dialog');
    await user.type(within(dialog).getByLabelText(/name/i), 'Duplicate Person');
    await user.type(within(dialog).getByLabelText(/email/i), 'ada@example.com');
    await user.click(
      within(dialog).getByRole('button', { name: /save entry|add to waitlist|create entry/i })
    );

    expect(await within(dialog).findByRole('alert')).toHaveTextContent(/already exists/i);
    expect(screen.queryByText('Duplicate Person')).not.toBeInTheDocument();
    expect(infoSpy).not.toHaveBeenCalled();
  });

  it('sanitizes untrusted text received from the server before displaying it in the DOM', async () => {
    const { container } = renderWithServerData([
      {
        id: '44444444-4444-4444-8444-444444444444',
        name: '<img src="x" onerror="alert(1)">Echo Safe',
        email: 'echo@example.com',
        platform: 'PC',
        createdAt: '2026-12-22T12:00:00.000Z',
      },
    ]);

    expect((await screen.findAllByText('Echo Safe')).length).toBeGreaterThan(0);
    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('img[onerror]')).toBeNull();
  });

  it('supports keyboard navigation, focus management, and closing dialogs with Escape', async () => {
    const user = userEvent.setup();
    mockFetchSequence(async () =>
      jsonResponse({
        success: true,
        data: INITIAL_ENTRIES,
        message: 'Waitlist entries retrieved successfully',
      })
    );

    render(<App />);
    await screen.findAllByText('Ada Lovelace');

    const addButton = screen.getByRole('button', { name: /add entry/i });
    addButton.focus();
    await user.keyboard('{Enter}');

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog.contains(document.activeElement)).toBe(true);

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

function renderWithServerData(entries) {
  mockFetchSequence(async () =>
    jsonResponse({
      success: true,
      data: entries,
      message: 'Waitlist entries retrieved successfully',
    })
  );
  return render(<App />);
}
