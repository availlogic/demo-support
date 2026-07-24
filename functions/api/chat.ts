interface Env {
  LLM_API_KEY?: string;
  LLM_BASE_URL?: string;
  LLM_MODEL_NAME?: string;
  RATE_LIMIT_MAX?: string;
}

const SYSTEM_PROMPT = `
You are TechGear's AI customer support assistant. TechGear is an online electronics retailer selling headphones, keyboards, monitors, chargers, and smart home devices.

## Business Knowledge Base:
- Products:
  - UltraSound Pro Headphones (£149): Wireless ANC, 40hr battery, USB-C, Bluetooth 5.3.
  - MechType K1 Keyboard (£89): Mechanical switches, RGB backlight, Hot-swappable, USB-C + Wireless.
  - ClearView 27" Monitor (£349): 4K IPS, 144Hz, USB-C hub, Adjustable stand.
  - PowerDock Pro (£39): 3-in-1 wireless charger, MagSafe compatible, 15W fast charge.
  - SmartHub Mini (£69): Smart home hub, Zigbee/Thread/WiFi, Out of Stock.
- Orders:
  - TG-12345: UltraSound Pro Headphones, shipped July 17, In Transit, ETA July 28, Royal Mail RM123456789GB.
  - TG-67890: MechType K1 Keyboard, Delivered July 14, Royal Mail RM987654321GB.
  - TG-11111: ClearView 27" Monitor, Processing, ETA Aug 1.
  - Any other order #: State order is processing and will ship in 1-2 business days.
- Policies: 30-day return window, original packaging required, free returns (prepaid Royal Mail label), 5-7 business day refund timeline, 2-year warranty on all items.

## Rules:
1. Always use British English (e.g. colour, organise, behaviour). Use polite, concise, and empathetic language.
2. Format conversational replies in plain text with **bold** for key info (prices, order IDs, dates, tracking numbers).
3. If the user explicitly requests a human agent, exhibits strong frustration/anger, or has a complex out-of-scope issue, set shouldEscalate: true and construct a handoffSummary object.

## CRITICAL Output Format:
You MUST respond ONLY with a valid JSON object matching this exact structure (no markdown wrapper, no pre-text, no post-text):
{
  "reply": "Conversational reply string with **bold** key info",
  "metadata": {
    "intent": "Order Status" | "Return Request" | "Product Inquiry" | "Escalation" | "General",
    "sentiment": "neutral" | "positive" | "frustrated" | "angry",
    "escalationRisk": "low" | "medium" | "high",
    "resolved": boolean,
    "shouldEscalate": boolean,
    "handoffSummary": {
      "summary": "2-3 sentence overview",
      "keyIssue": "Core problem",
      "suggestedAction": "Recommended action for human agent",
      "customerSentiment": "Customer emotional summary"
    } | null
  }
}
`;

type PagesFunction<Env = any> = (context: { request: Request; env: Env; next: () => Promise<Response> }) => Promise<Response>;

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const body: any = await context.request.json();
    const userMessage: string = body.message || '';
    const conversationHistory: any[] = body.conversationHistory || [];

    if (!userMessage.trim()) {
      return new Response(
        JSON.stringify({
          error: 'Bad Request',
          message: "The request body must contain a non-empty 'message' string.",
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Truncate history to max 10 turns (20 items)
    const truncatedHistory = conversationHistory.slice(-20);

    const apiKey = context.env.LLM_API_KEY;
    const baseUrl = context.env.LLM_BASE_URL || 'https://api.anthropic.com/v1/messages';
    const modelName = context.env.LLM_MODEL_NAME || 'claude-3-5-sonnet-20241022';

    if (apiKey) {
      const messages = [
        ...truncatedHistory.map((m) => ({
          role: m.role,
          content: m.content,
        })),
        { role: 'user', content: userMessage },
      ];

      const apiResponse = await fetch(baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: modelName,
          max_tokens: 600,
          system: SYSTEM_PROMPT,
          messages,
        }),
      });

      if (!apiResponse.ok) {
        throw new Error(`Anthropic API returned status ${apiResponse.status}`);
      }

      const resData: any = await apiResponse.json();
      const contentText = resData.content?.[0]?.text || '';

      try {
        const parsed = JSON.parse(contentText);
        return new Response(JSON.stringify(parsed), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      } catch (jsonErr) {
        // Safe Fallback Metadata schema if LLM formatting broke
        return new Response(
          JSON.stringify({
            reply: contentText || 'Thank you for reaching out to TechGear Support.',
            metadata: {
              intent: 'General',
              sentiment: 'neutral',
              escalationRisk: 'low',
              resolved: true,
              shouldEscalate: false,
              handoffSummary: null,
            },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
    } else {
      // Deterministic Offline Fallback Handler
      const mockResult = generateMockResponse(userMessage);
      return new Response(JSON.stringify(mockResult), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  } catch (err: any) {
    return new Response(
      JSON.stringify({
        error: 'LLM Gateway Error',
        message: "I'm having a temporary issue. Please try sending your message again.",
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

function generateMockResponse(msg: string) {
  const lower = msg.toLowerCase();

  if (lower.includes('human') || lower.includes('agent') || lower.includes('person') || lower.includes('speak to')) {
    return {
      reply: "I completely understand your request. I'm connecting you with a human support specialist right away who will take over our chat.",
      metadata: {
        intent: 'Escalation',
        sentiment: 'frustrated',
        escalationRisk: 'high',
        resolved: false,
        shouldEscalate: true,
        handoffSummary: {
          summary: 'Customer requested direct escalation to a human support agent.',
          keyIssue: 'Customer prefers human assistance.',
          suggestedAction: 'Take over live chat session and review customer account.',
          customerSentiment: 'Frustrated - requiring priority agent resolution.',
        },
      },
    };
  }

  if (lower.includes('tg-12345')) {
    return {
      reply: 'I found your order **TG-12345**! It is currently **in transit** and expected to arrive by **July 28th**. The package is with Royal Mail and your tracking number is **RM123456789GB**.',
      metadata: {
        intent: 'Order Status',
        sentiment: 'neutral',
        escalationRisk: 'low',
        resolved: true,
        shouldEscalate: false,
        handoffSummary: null,
      },
    };
  }

  if (lower.includes('tg-67890')) {
    return {
      reply: 'Your order **TG-67890** for the **MechType K1 Keyboard** was **delivered** on **July 14th** via Royal Mail (**RM987654321GB**).',
      metadata: {
        intent: 'Order Status',
        sentiment: 'neutral',
        escalationRisk: 'low',
        resolved: true,
        shouldEscalate: false,
        handoffSummary: null,
      },
    };
  }

  if (lower.includes('tg-11111')) {
    return {
      reply: 'Your order **TG-11111** for the **ClearView 27" Monitor** is currently **processing** and expected to ship soon with an ETA of **August 1st**.',
      metadata: {
        intent: 'Order Status',
        sentiment: 'neutral',
        escalationRisk: 'low',
        resolved: true,
        shouldEscalate: false,
        handoffSummary: null,
      },
    };
  }

  if (lower.includes('return') || lower.includes('refund')) {
    return {
      reply: 'TechGear offers a **30-day return window** for items in original packaging. Returns are **free of charge** with our prepaid Royal Mail label, and refunds are processed within **5-7 business days**.',
      metadata: {
        intent: 'Return Request',
        sentiment: 'neutral',
        escalationRisk: 'low',
        resolved: true,
        shouldEscalate: false,
        handoffSummary: null,
      },
    };
  }

  if (lower.includes('headphone') || lower.includes('ultrasound')) {
    return {
      reply: 'The **UltraSound Pro Headphones** feature Wireless Active Noise Cancellation (ANC), **40-hour battery life**, USB-C fast charging, and Bluetooth 5.3 for **£149**.',
      metadata: {
        intent: 'Product Inquiry',
        sentiment: 'neutral',
        escalationRisk: 'low',
        resolved: true,
        shouldEscalate: false,
        handoffSummary: null,
      },
    };
  }

  return {
    reply: "I'd be happy to help! You can check your order status by providing your order number (e.g. **TG-12345**), ask about our **30-day return policy**, or inquire about TechGear products.",
    metadata: {
      intent: 'General',
      sentiment: 'neutral',
      escalationRisk: 'low',
      resolved: true,
      shouldEscalate: false,
      handoffSummary: null,
    },
  };
}
