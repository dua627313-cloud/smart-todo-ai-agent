import OpenAI from "openai";
import dotenv from "dotenv";
import readline from "readline/promises";
import pool from "./db.js";
dotenv.config();
const client = new OpenAI({apiKey: process.env.OPENAI_API_KEY});
const tools = [
    { type : "function",
    function : {
        name : "addTodo",
        description : "Add a new todo",
        parameters :{
            type : "object",
            properties: {
                todo: {
                    type : "string",
                    description : "The todo text"
                },
            },
            required : ["todo"],
        }
    }
},
{
    type : "function",
    function : {
        name : "deleteTodo",
        description : "Delete a todo by id",
        parameters :{
            type : "object",
            properties:{
                id : {
                    type : "number" ,
                    description : "The todo id"
                }
            },
            required: ["id"]
        }
    }
},
{ type : "function",
    function : {
        name : "getAllTodos",
        description : "Get all todos",
        parameters:{
            type : "object",
            properties : {}
        }
    }
},
{
    type : "function",
    function : {
        name : "searchTodo",
        description : "Search todos by keyword",
        parameters:{
            type : "object",
            properties : {
                search : {
                    type : "string",
                    description : "search keyword"
                }
            },
            required: ["search"]
        }
    }
}
]
async function addTodo(todo){
    const result = await pool.query(
        `INSERT INTO todos (todo) VALUES ($1) RETURNING *`,
        [todo]
    );
    return result.rows[0];
}
async function deleteTodo(id){
    await pool.query(`DELETE FROM todos WHERE id =  $1` , [id]);
    return {message : `Todo ${id} deleted`}
}
async function getAllTodos(){
    const result = await pool.query(`SELECT * FROM todos ORDER BY created_at DESC`);
    return result.rows;
}
async function searchTodo(search){
    const result = await pool.query(
        `SELECT * FROM todos WHERE todo ILIKE $1`,
        [`%${search}%`]
    )
    return result.rows;
}
async function callFunction(name , args){
    if(name === "addTodo") return await addTodo(args.todo);
    if(name === "deleteTodo") return await deleteTodo(args.id);
    if(name === "getAllTodos") return await getAllTodos();
    if(name === "searchTodo") return await searchTodo(args.search);
};
const messages = [
    {
        role : "system",
        content : "You are a helpful todo assistant. You can add, delete , search and get all todos for the user by using the provided tools."
    }
];
const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
while(true){
    const input = await rl.question(">>");
    if(input === "exit") process.exit();

    messages.push({ role: "user", content: input })

    const res = await client.chat.completions.create({ model: "gpt-4o-mini", messages, tools });
    const msg = res.choices[0].message;

   if (msg.tool_calls) {
    messages.push(msg)
    
    const { name, arguments: args } = msg.tool_calls[0].function;
    const result = await callFunction(name, JSON.parse(args));
    messages.push({ role: "tool", tool_call_id: msg.tool_calls[0].id, content: JSON.stringify(result) });
    
    console.log('AI:', result)
} else {
    messages.push({ role: "assistant", content: msg.content });
    console.log('AI:', msg.content)
}
}
