# smart-todo-ai-agent
An agentic AI-powered todo assistant built with Node.js, OpenAI Function Calling, and PostgreSQL. The assistant can understand natural language requests and autonomously decide which tools to use for managing tasks.
Features
Add new todos using natural language
Delete todos by ID
Search todos by keyword
Retrieve all saved todos
AI-powered tool/function calling
PostgreSQL database integration
Conversational memory using message history
Command-line chat interface
Tech Stack
Node.js
OpenAI API
PostgreSQL
pg
dotenv
How It Works

The project uses OpenAI Function Calling to create an agentic workflow.

Flow:

User Input → AI Reasoning → Tool Selection → Database Operation → AI Response

The AI model dynamically decides which function/tool to call based on the user's request.

Example:

>> add buy groceries
AI: Todo added successfully

>> show all todos
AI: [ ...todos ]
Available Tools
addTodo()

Adds a new todo to the database.

deleteTodo()

Deletes a todo using its ID.

getAllTodos()

Retrieves all saved todos.

searchTodo()

Searches todos using keywords.

Installation

Clone the repository:

git clone https://github.com/dua627313-cloud/smart-todo-ai-agent.git

Move into the project folder:

cd smart-todo-ai-agent

Install dependencies:

npm install
Environment Variables

Create a .env file and add:

OPENAI_API_KEY=your_openai_api_key
DATABASE_URL=your_postgresql_connection_url
Run the Project
node index.js
Example Commands
add finish DBMS assignment
delete todo 2
search database
show all todos
Project Goal

This project was built to explore agentic AI systems using function calling and autonomous tool execution with real database operations.
Project Goal

This project was built to explore agentic AI systems using function calling and autonomous tool execution with real database operations.
