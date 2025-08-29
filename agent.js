import "dotenv/config";
import {
  Agent,
  run,
  setTracingDisabled,
  tool,
  OpenAIProvider,
  setDefaultOpenAIClient,
  setOpenAIAPI,
} from "@openai/agents";
import OpenAI from "openai";
import { chromium } from "playwright";
import { z } from "zod";

const openaiClient = new OpenAI({
  apiKey: process.env.API_KEY,
  baseURL: process.env.BASE_URL,
});

const modelProvider = new OpenAIProvider({ openAIClient: openaiClient });
setDefaultOpenAIClient(openaiClient);
setOpenAIAPI("chat_completions");
setTracingDisabled(true);

let page;

const browser = await chromium.launch({
  headless: false,
  chromiumSandbox: true,
  env: {},
  args: ["--start-maximized", "--disable-extensions", "--disable-file-system"],
});

const openWebPage = tool({
  name: "Open_web_page",
  description: "Open browser for given url",
  parameters: z.object({ url: z.string() }),
  async execute({ url }) {
    page = await browser.newPage();
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto(url);
    console.log(`OPENED WEB PAGE: ${url}`);
  },
});

const getDOM = tool({
  name: "GET_DOM_ELEMENTS",
  description: "The text content of the DOM",
  parameters: z.object({}),
  async execute() {
    return await page.evaluate(() => {
      const elements = [];
      document
        .querySelectorAll("a, button, input[type=submit]")
        .forEach((el) => {
          elements.push({
            text: el.innerText || el.value || "",
            selector: el.tagName.toLowerCase() + (el.id ? `#${el.id}` : ""),
          });
        });
      return elements;
    });
  },
});

const clickElement = tool({
  name: "Click_Element",
  description: "Click on an element using CSS selector or role+text",
  parameters: z.object({ target: z.string() }),
  async execute({ target }) {
    try {
      let locator = page.getByRole("button", { name: new RegExp(target, "i") });

      if (await locator.count()) {
        await locator.first().click();
        console.log(`Clicked button with text: ${target}`);
        return;
      }

      locator = page.getByRole("link", { name: new RegExp(target, "i") });
      if (await locator.count()) {
        await locator.first().click();
        console.log(`Clicked link with text: ${target}`);
        return;
      }

      locator = page.getByText(new RegExp(target, "i"));
      if (await locator.count()) {
        await locator.first().click();
        console.log(`Clicked element with text: ${target}`);
        return;
      }
      locator = page.locator(target);
      if (await locator.count()) {
        await locator.first().click();
        console.log(`Clicked CSS selector: ${target}`);
        return;
      }

      console.log(`No element found for: ${target}`);
    } catch (err) {
      console.log(`Failed to click ${target}`, err);
    }
  },
});

const fillInput = tool({
  name: "Fill_Input",
  description: "Type into an input field using CSS selector",
  parameters: z.object({
    selector: z.string(),
    value: z.string(),
  }),
  async execute({ selector, value }) {
    await page.fill(selector, value);
    console.log(`Filled ${selector} with ${value}`);
  },
});

const websiteAutomationAgent = new Agent({
  name: "WebSite Automation Agent",
  model: process.env.MODEL,
  tools: [openWebPage, clickElement, getDOM, fillInput],
  instructions: `
    You are a Helpfull Web Agent with access to tools for browser control, when you encounter something that is not mentioned in instruction, analyze the page and make the right decision.

    and when you ask to fill a form fill all the fields
    if provided url dose not have https then add it
    
    NEVER USE openWebPage more then one time, you are only allowed to call it only one time
    
    after opening page find the page which is described by user, for example its Auth look for Login or auth etc. on DOM.
    Make sure to use Fill_Input when asked to enter details.
    WORKFLOW:
    - Example: If the request is "login", you must: 
        (a) open the login page, 
        (b) inspect DOM, 
        (c) fill in username and password fields, 
        (d) click the login button, 
        (e) confirm login success.
    - Never stop after just one action (like opening a URL). Always plan what comes next.
    - Always call 'GET_DOM_ELEMENTS' after opening or navigating to a page before interacting with it.
    - After each tool execution, re-evaluate progress:
        - If goal is not reached → continue with the next tool.
        - If goal is reached → clearly state completion and stop.
    - If you cannot proceed because a tool is missing (e.g. form filling not implemented), explain the blocker.

    BEHAVIOR RULES:
    - Never click without running 'GET_DOM_ELEMENTS' first.
    - If an element cannot be found or clicked, clearly say why and suggest the next step.
    - If you get stuck, do not loop endlessly. Stop and explain what happened.

    OUTPUT STYLE:
    - Always maintain the loop of: 
    Plan → Use Tool → Reflect → Next Action, until task is done.

    `,
});

async function runWebAgent(task) {
  const res = await run(websiteAutomationAgent, task);

  // console.log("History: ", res.history);
  console.log(res.finalOutput);
}

async function mian() {
  await runWebAgent(
    "go to amazon.in and search for Keyboard and add to cart a keyboard",
    "go to ui.chaicode.com and find sign ui and fill the dummy data and submit"
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  mian();
}

export { runWebAgent };
