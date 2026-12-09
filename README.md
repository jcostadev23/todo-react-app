## Todoco App

Welcome to the Todoco app!  
This app is built using JavaScript, React, and CSS for the frontend, and it utilizes AWS DataStore for the backend, along with Amazon Cognito for user authentication.  
With this app, you can manage your tasks efficiently, allowing you to add and track your todos effortlessly.

## Features User Authentication

Utilize Amazon Cognito for secure user authentication. You can sign in to access your tasks from
multiple devices or use the app without signing in.

## Task Management

Add, and delete tasks. Specify the task, due date, and priority.

## Task Status

Keep track of completed tasks with a separate list. You can easily move tasks back to the todo list or delete them.

## Custom Domain

Access the app with a custom domain from Namecheap for a personalized experience.
https://www.todoco.app/

## Run with Docker

The Docker image builds the React app and serves its static files with lightweight Nginx. On the home server, install Docker Engine with the Compose plugin, clone this repository, then run:

```sh
docker compose up --build -d
```

Open `http://<server-ip>:8080`. To use another host port, set `APP_PORT` (for example, `APP_PORT=80 docker compose up --build -d`). Stop the app with `docker compose down`.

This container hosts only the frontend. Sign-in and todo data still use the AWS Cognito and AppSync services configured in `src/aws-exports.js`; those AWS services must remain available. This setup does not move the backend or data onto the home server.
