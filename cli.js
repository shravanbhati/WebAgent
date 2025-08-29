#!/usr/bin/env node

import chalk from "chalk";
import figlet from "figlet";
import inquirer from "inquirer";
import ora from "ora";
import gradient from "gradient-string";

import { runWebAgent } from "./agent.js";

function showBanner() {
  console.clear();
  const bannerText = figlet.textSync("WEB AGENT", {
    font: "ANSI Shadow",
  });
  const gradientBanner = gradient(["#00aaff", "#46ec14ff", "#ff9d00ff"])(
    bannerText
  );
  console.log(gradientBanner);

  console.log(
    chalk.bold.hex("#00ffff")(
      "\nWelcome to WebAgent CLI — AI powered web automation\n"
    )
  );
}

const menuOptions = [
  {
    name: chalk.cyan("[1] WebAgent"),
    value: "webagent",
    description: "Run a web automation task with AI.",
  },
  {
    name: chalk.red("[0] Exit"),
    value: "exit",
    description: "Quit WebAgent CLI.",
  },
];

async function runWebAgentTask() {
  const { task } = await inquirer.prompt([
    {
      type: "input",
      name: "task",
      message: "Describe the web automation task you want to perform:",
      default:
        "Go to amazon.in and search for Keyboard and add to cart a keyboard",
    },
  ]);

  if (!task) {
    console.log(chalk.red("Task cannot be empty."));
    return;
  }

  const spinner = ora(`Running WebAgent with task: "${task}"`).start();

  try {
    await runWebAgent(task);
    spinner.succeed(chalk.green("Task completed successfully!"));
  } catch (error) {
    spinner.fail(chalk.red(`Error running task: ${error.message}`));
  }
}

async function mainMenu() {
  showBanner();

  while (true) {
    const { choice } = await inquirer.prompt([
      {
        type: "list",
        name: "choice",
        message: chalk.magenta("Select an option:"),
        choices: menuOptions.map((opt) => ({
          name: opt.name,
          value: opt.value,
          short: opt.description,
        })),
        pageSize: 5,
      },
    ]);

    if (choice === "exit") {
      console.log(
        chalk.bold.hex("#ff69b4")("\nGoodbye! Thanks for using WebAgent CLI.\n")
      );
      process.exit(0);
    }

    switch (choice) {
      case "webagent":
        await runWebAgentTask();
        break;
    }

    const { again } = await inquirer.prompt([
      {
        type: "confirm",
        name: "again",
        message: "Do you want to return to the main menu?",
        default: true,
      },
    ]);
    if (!again) {
      console.log(
        chalk.bold.hex("#ff69b4")("\nGoodbye! Thanks for using WebAgent CLI.\n")
      );
      process.exit(0);
    }
    showBanner();
  }
}

mainMenu();
