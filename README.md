the offical instructions created on project creation are below, but I will explain some stuff here
## basic knowledge
NextJS is a framework which allows you to write react code, which is an extenstion of typescript which has premade functions made for webapp development
typescript itself is a strongly typed version of javascript
strongly typed means you have to assign each variable/datastructure a type, this can get complex at times, so you can use the cheatword :any to fix type errors temporarily
to open the project (assuming your in VScode) open up the terminal and type 'npm run dev', this will give you an option of 2 network links to open the app in VS or your browser
we are using tailwind css, which means we have no css files, we can simply add designs inline and in shorthand to html components by writing 'class=""' inside the componant, look at the shorthand on the docs it can get confusing

## different types of files and structures
React apps work differently to most python apps you would of made, the important main parts are
# the app directory
the app directory contains the majority of code the user will see and interact with, and will have files and code you are most familiar with in web development, most of your work as interns will be in this directory

# layout files
layout files are parent files, all page files will be slotted into the layout file, this allows you to make global changes to all files by changing the layout file
you can have multiple layout files, but these can easily stack, so we will ignore this for now

# global.css
global.css allows you to create "variables" or shorthand for tailwind, allowing you to turn a full sentance of design code into a few words, very useful if we have a standard but unique design for buttons or such

# page files and directory based routing
React and next uses directory based routing, meaning how you format the structure of folders, files and names is important
to make a new page you dont just add a file to the the app directory, you add an additional directory with the intended name of the webpage, like 'settings'
create a new file in that directory called 'page.tsx', all files must be called that dont name it anything else
start all files with 'export default function' follow the format found on the landing page (app/page.tsx) call the function something more descriptive than page, such as settingsPage

# components
the component directory is the second most important directory for us it allows you to create reusable parts such as buttons or designs and copy and paste them constantly into the app files
all componants we make should go in the 'shared' subfolder, any components we download from shad will automatically be put in a UI sub folder

## How to log in
since we are in development mode and testing, its likely your actual email will not work or will be very slow so do this

make an email with the format (NAME)+clerk_test@example.com, this will work and is what clerk expects
if asked to give a code sent to that email, input 424242, it will always be this




please look at the docs for React, NextJS, Tailwind and Clerk if you are confused, they are actually really good





This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Okay hello guys, react will work differently than most things you've done, I recommend using VScode for the IDE since thats what I use so ill be more likely to know whats going wrong if you cant get it to work.

to open the project from VS code open the terminal and type "npm run dev", you may need to download Node or npm since we are not using docker

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.
This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.
## Learn More
To learn more about Next.js, take a look at the following resources:
- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!
## Deploy on Vercel
The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.
Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
