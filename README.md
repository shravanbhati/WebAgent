# WebAgent CLI

An AI-powered web automation tool that can browse the web, interact with elements, and perform complex tasks automatically.

## Features

- **AI-Powered Automation**: Uses advanced AI to understand and execute web automation tasks
- **Browser Control**: Can open pages, click elements, fill forms, and navigate websites
- **Natural Language Interface**: Describe what you want to do in plain English
- **Visual CLI**: Beautiful command-line interface with colorful output and progress indicators
- **Error Handling**: Graceful error handling with informative messages

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd webagent
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.sample` to `.env`
   - Add your API key and other configuration values:
     ```
     MODEL=gemini-2.5-flash
     API_KEY=YOUR_API_KEY
     BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/
     ```

## Usage

Run the CLI interface:

```bash
npm run cli
```

Once started, you'll be presented with a menu:

- **WebAgent**: Run a web automation task
- **Exit**: Quit the application

When selecting WebAgent, you'll be prompted to describe the task you want to perform.

## Example Tasks

Here are some example tasks you can try:

1. "Go to amazon.in and search for Keyboard and add to cart a keyboard"
2. "Navigate to google.com and search for 'WebAgent CLI'"
3. "Visit github.com and login to my account"
4. "Go to a shopping site and add items to wishlist"

## How It Works

WebAgent uses a combination of:

- **OpenAI GPT models** for natural language understanding
- **Playwright** for browser automation
- **Custom tools** for specific web interactions

The agent follows a loop of:

1. **Plan** → Analyze the task and create a plan
2. **Use Tool** → Execute specific actions (click, fill, navigate)
3. **Reflect** → Check if the goal is achieved
4. **Next Action** → Continue until task completion

## Dependencies

- `@openai/agents`: AI agent framework
- `playwright`: Browser automation
- `chalk`: Colorful terminal output
- `figlet`: ASCII art banners
- `inquirer`: Interactive command-line prompts
- `ora`: Elegant terminal spinners
- `gradient-string`: Colorful gradient text

## Project Structure

```
webagent/
├── agent.js          # Main agent implementation
├── cli.js            # Command-line interface
├── package.json      # Project dependencies and scripts
├── .env.sample       # Environment variables template
├── .gitignore        # Git ignore file
└── public/           # Public assets directory
```

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Author

Shravan Bhati
