# **INNGEST: INTRODUCTION**
## *Deepening in Professional Skills 2ºCS DAM 25/26*  
>Apply any Inngest process to an existing project.

## **Process:**

Used an existing test API project (https://github.com/1001inchNails/apiTestCicd) and I modified it to add Inngest functionality.

In this case it was just a simple Telegram notification each time the endpoint `/test` is used.

First I made an `inngest` folder, containing both the client file and functions folder. The former just creates a client with name/ID and the latter contains the inngest event to send the message to Telegram, which gets the request logic from `utils/telegram` (it uses `axios` as http client).

The entry point, `index`, is modified to start the inngest client and functions, and to add the test endpoint that sends the hardcoded message every time is used.

It also starts Inngest, sending the client and functionalities to the `serve` function.

As environment variables, we need:

    - PORT: (optional)
    - TELEGRAM_BOT_TOKEN: provided by BotFather
    - TELEGRAM_CHAT_ID: we need to send a message to the bot and then use this url (https://api.telegram.org/bot<token>/getUpdates) and look for the chat ID number

The `package.json` was copied from the example provided by our amazing teacher, who everybody loves. URL: https://github.com/Roberprofe/ejemplo-inngest

It only needed some minor adjustments for the files locations.

## **Files:**

```
==================================================
├── inngest/
│   ├── functions/
│   │   └── telegram-notify.js
│   └── client.js
├── utils/
│   └── telegram.js
├── .env
├── .gitignore
├── pics
├── index.js
├── package-lock.json
├── package.json
└── README.md
==================================================
```

    

## Tech:
Dependencies

    axios: ^1.6.2

    dotenv: ^16.3.1

    express: ^4.18.2

    inngest: ^3.15.0

Dev Dependencies

    @inngest/test: ^0.1.9

    concurrently: ^8.2.2

    cross-env: ^10.1.0

    jest: ^29.7.0

    nodemon: ^3.0.2

    supertest: ^6.3.3

## Screenshots:

Bot creation:

![1](./pics/01.jpg)

Bot started:

![2](./pics/02.jpg)

API started:

![3](./pics/03.png)

API starts correctly:

![4](./pics/04.png)

/test endpoint used:

![5](./pics/05.png)

Message sent succesfully:

![6](./pics/06.jpg)