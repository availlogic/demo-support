import { test, expect } from '@playwright/test';

test.describe('TechGear Support Chat Widget E2E Scenarios', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  async function ensureSidebarVisible(page: any) {
    const toggleBtn = page.getByTestId('toggle-insights-drawer');
    if (await toggleBtn.isVisible()) {
      await toggleBtn.click();
    }
  }

  test('AC-1: Greeting message & 4 Quick Action pills render on initial load', async ({ page }) => {
    await expect(page.getByTestId('topbar')).not.toBeAttached();
    await expect(page.getByTestId('scene-header')).toBeVisible();
    await expect(page.getByText("Hi! I'm TechGear's AI assistant")).toBeVisible();
    await expect(page.getByTestId('quick-actions')).toBeVisible();
    await expect(page.getByTestId('quick-action-check-order-status')).toBeVisible();
    await expect(page.getByTestId('quick-action-returns-&-refunds')).toBeVisible();
    await expect(page.getByTestId('quick-action-product-questions')).toBeVisible();
    await expect(page.getByTestId('quick-action-contact-human-agent')).toBeVisible();
  });

  test('AC-2: Order tracking scenario returns status, ETA, and tracking link', async ({ page }) => {
    await page.getByTestId('chat-input').fill('Where is my order TG-12345?');
    await page.getByTestId('send-button').click();

    await expect(page.getByTestId('message-assistant').getByText('TG-12345')).toBeVisible();
    await expect(page.getByText('in transit')).toBeVisible();
    await expect(page.getByText('RM123456789GB')).toBeVisible();

    await ensureSidebarVisible(page);
    await expect(page.getByTestId('metric-intent')).toContainText('Order Status');
  });

  test('AC-3: Return policy scenario provides 30-day window and free shipping info', async ({ page }) => {
    await page.getByTestId('quick-action-returns-&-refunds').click();

    await expect(page.getByText('30-day return window')).toBeVisible();
    await expect(page.getByText('free of charge')).toBeVisible();

    await ensureSidebarVisible(page);
    await expect(page.getByTestId('metric-intent')).toContainText('Return Request');
  });

  test('AC-4: Product Q&A scenario returns pricing and specs', async ({ page }) => {
    await page.getByTestId('quick-action-product-questions').click();

    await expect(page.getByTestId('message-assistant').getByText('UltraSound Pro Headphones')).toBeVisible();
    await expect(page.getByText('40-hour battery life')).toBeVisible();
    await expect(page.getByText('£149')).toBeVisible();

    await ensureSidebarVisible(page);
    await expect(page.getByTestId('metric-intent')).toContainText('Product Inquiry');
  });

  test('AC-5: Escalation scenario triggers inline & sidebar handoff cards and transfer message', async ({ page }) => {
    await page.getByTestId('quick-action-contact-human-agent').click();

    await expect(page.getByTestId('handoff-card').first()).toBeVisible();
    await expect(page.getByText('connected to the next available agent')).toBeVisible();

    await ensureSidebarVisible(page);
    await expect(page.getByTestId('metric-status')).toContainText('Escalated to Agent');
  });

  test('AC-6: Live telemetry updates intent, turn count, and sentiment in sidebar', async ({ page }) => {
    await ensureSidebarVisible(page);
    await expect(page.getByTestId('metric-turns')).toContainText('0');

    await page.getByTestId('chat-input').fill('Where is my order TG-12345?');
    await page.getByTestId('send-button').click();

    await expect(page.getByTestId('metric-turns')).toContainText('1');
    await expect(page.getByTestId('metric-intent')).toContainText('Order Status');
  });
});
