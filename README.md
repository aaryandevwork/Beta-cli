# Beta-CLI

An AI-powered command-line assistant that understands natural-language
instructions and performs file operations through AI tool calling.

Beta-CLI is built with JavaScript, Node.js, Groq, and LangChain. It is
currently under development.

## Features

-   **Natural-language instructions** --- Give instructions to the CLI
    in simple English.
-   **File and folder operations** --- Create and update files and
    folders through custom tools.
-   **File reading** --- Read existing file contents.
-   **User confirmation** --- Confirm file modifications before they are
    executed.
-   **API key setup** --- On first launch, the CLI asks for the Groq API
    key and saves it for subsequent runs.

## Tech Stack

-   JavaScript
-   Node.js
-   Groq
-   LangChain
-   LangGraph

## Project Structure

``` text
Beta-CLI/
├── src/
│   ├── ai/
│   │   ├── graph/
│   │   │   ├── graph.js
│   │   │   └── node.js
│   │   └── tools/
│   │       └── files.tool.js
│   ├── utils/
│   │   ├── constant.js
│   │   ├── file.util.js
│   │   └── readline.js
│   └── main.js
├── cli.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
└── steps.txt
```

## Prerequisites

-   Node.js and npm
-   A Groq API key

## Installation

1.  Clone the repository:

    ``` bash
    git clone <your-repository-url>
    cd Beta-CLI
    ```

2.  Install dependencies:

    ``` bash
    npm install
    ```

3.  Link the CLI globally for local development:

    ``` bash
    npm link
    ```

4.  Start Beta-CLI:

    ``` bash
    beta
    ```

    On the first launch, follow the prompt to provide your Groq API key.
    The application creates its `.env` file automatically; you do not
    need to create it manually.

## Example

After starting the CLI, enter a natural-language instruction:

``` text
[User]: Create a folder named run

[Tool]: Creating/updating files ...

Do you want to proceed? (yes/no): yes
```

The CLI asks for confirmation before carrying out the file modification.

## Environment Variables

The Groq API key is requested during the first run and saved in a `.env`
file by the application. Keep this file private and do not commit it to
version control.

## Development

After making changes to the local project, run:

``` bash
npm link
```

Then launch the CLI with:

``` bash
beta
```

## Project Status

**Under development.** Features and usage may change as the project
evolves.
