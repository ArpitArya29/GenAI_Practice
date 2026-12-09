# Prompting
The approach of giving instructions or prompts to the models

>**1. Zero Shot prompting**:  
 A process of giving the direct prompt to the AI models for getting the result.  
Direct instructions to direct answer  
[code: zero-shot](../Prompting/01_zero.js)

>**2. Few shot prompting**:  
 Process of giving the prompt to the AI models with some examples, keeping/referencing that example, the model responds according to the example.  
Basically we can control our model slightly  
[code: few-shot](../Prompting/02_few_shot.js)

>**3. Chain of Thought Prompting**:  
 Here the instructions/problems is breaked up into several steps, and it is getting solved before giving the final output  
In this process, we give out model a **System Prompt** including several breakdown rules, and steps what to perform on the given instructions  
```
In AI models, there are several terms/types of giving instructions (prompting styles) having different roles
- USER: Which the user asks to the model
- SYSTEM: It sets the initial context to the model before performing the operation into the information
    - It is something that regulates the AI model to approach the problem statement/instruction given by the user
    - The complete context if feeded up to the model using these system prompts handling the behaviour of the model
```
[code: COT](../Prompting/03_cot.js)  
[code: Using openrouter SDK openAI compatibility](../Prompting/COT_openrouter.js)

>**4. Chain of Thought (With tools)**
Here we are providing a tools(any fuctions that is designed for a specific functionality) to the model, using them, our model can actually use the provided tools for the result
- Like a functionality that makes any functional API call
```
## Pipeline
- We tell the agents in the system prompt, that we have a process pipeline named TOOL_REQUEST, where the agents can request the tools that could be suitable
- Also, we will provide the agents the available tools options, with their functionality and signatures, which ensures the agent that which tool could be used whenever required
- For requesting the tool, we asks for the agent to provide the tool_name as an output (TOOL_REQUEST) along with the inputs such that we can call the tool from the loop(where the agents actually called)
- Now, in the final step, whenever there is the tool reques, we can simply call the tools which we have defined in our codebase
```
[code: COT_Tools](../Prompting/04_cot_tool.js)

```
- Loop Engineering
This is the practice of designing an AI agents control system through repeated cycles of acting, observing results, and deciding what to do next until a desired goal is met

- Harness Engineering
In simple terms, Harness Engineering is the combination of prompting, loop and tools used for the AI agents such that it can decide the workflow and can use the provided tools to accomplish the task
```