---
title: You Bought a Domain. But Where Does Your Website Actually Live?
slug: you-bought-a-domain
order: 1
category: Web fundamentals
readTime: 6 min read
date: October 2, 2026
isoDate: 2026-10-02
linkedin: https://www.linkedin.com/pulse/you-bought-domain-where-does-your-website-actually-live-olamoyegun-xvure/
cover: /images/articles/where-does-your-website-live.png
coverAlt: 
description: 
---

A developer probably told you:

“You need a domain and hosting.”

So you bought both.

But what exactly did you pay for?

Why do you need two different things just to have a website?

And what are DNS, SSL, servers, and deployment that developers keep talking about?

Let's break it down without the technical jargon.

Imagine you're opening a physical business.

You need an address so people can find you.

You need a building where your business operates.

You need a way to direct people to the right location.

You need security.

And eventually, you need to open the doors so customers can come in.

> A website works in a surprisingly similar way.

## 1. Your Domain Is Your Online Address

Take a domain like:

mybusiness.com

That's the name people use to find your website online.

Imagine you open a physical shop.

You wouldn't tell your customers:

“My shop is inside building 192.168.1.10.”

You'd give them an easy-to-remember address.

Your domain does something similar.

Instead of remembering technical details, people can simply type:

mybusiness.com

So:

:::callout
Domain = The name people use to reach your website.
:::

But there's a problem.

An address alone isn't a building.

That's where hosting comes in.

## 2. Hosting Is Where Your Website Runs

Your website contains things like:

- Code
- Images
- Videos
- Fonts
- Pages
- Files
- Databases, depending on the website

Those resources need computing infrastructure to run and be delivered to visitors.

That's what web hosting provides.

Think of your physical business again.

Your domain is the address.

Your hosting is the place and resources your business uses to operate.

You can own:

mybusiness.com

but if there's no website connected to it, visitors won't have anything useful to see.

So:

:::callout
Domain = The name people use to find you. Hosting = The service and infrastructure used to run and serve your website.
:::

## 3. So What Is a Server?

You might now be wondering:

“Okay, but where is this website actually running?”

That's where servers come in.

A server is a computer or computing system designed to provide resources and respond to requests over a network.

When someone visits your website, the infrastructure running your website receives their request and sends the necessary resources back to their browser.

Think of the server as the building or facility where the business operates.

You don't need to understand every component inside the server to use a website.

Just like you don't need to understand a shopping mall's electrical system before walking into a store.

You simply use it.

## 4. What Does DNS Do?

Now we have a domain and somewhere for the website to run.

But there's still a problem.

Your domain is a human-friendly name.

Computers need to know where that name should lead.

That's where DNS comes in.

DNS stands for Domain Name System.

Think of DNS like a directory or signpost.

Someone says:

“I'm looking for mybusiness.com.”

DNS helps answer:

“That name points to this destination.”

It helps connect your domain name to the appropriate server or service hosting your website.

You normally don't see this process happening.

It happens behind the scenes.

## 5. What Is SSL and Why Do Websites Have HTTPS?

You've probably noticed that some websites start with:

https://

and show a lock icon in the browser.

That's related to SSL/TLS.

In simple terms, HTTPS helps encrypt information travelling between your browser and the website.

Think of it like having a private conversation with a business instead of shouting your information across a crowded room.

This is especially important when people are entering information such as:

- Passwords
- Payment details
- Personal information
- Contact information

So:

:::callout
HTTPS = An encrypted connection between your browser and the website.
:::

One important thing to remember:

The padlock doesn't automatically mean a website or business is trustworthy.

It means the connection is protected using HTTPS.

## 6. What Does “Deployment” Mean?

Here's another word developers use all the time:

Deployment.

Imagine you've spent weeks preparing your physical shop.

You've painted it.

You've arranged the products.

You've installed the lights.

Everything is ready.

But the shop is still closed.

Deployment is the process of putting your website or a new version of it into the environment where people can access it.

A developer might build the website on their own computer first.

But customers aren't going to visit the developer's computer.

The website needs to be deployed to infrastructure that can serve it over the internet.

That's deployment.

:::callout
Building the website = Preparing the shop.

Deployment = Opening the shop so customers can access it.
:::

And deployment doesn't necessarily happen only once.

Whenever developers release updates, fixes, or new features, they may deploy a new version of the website.

## So What Happens When Someone Visits Your Website?

Let's put everything together.

Imagine someone wants to visit:

mybusiness.com

They type the address into their browser.

:::steps
Step 1: Domain
The visitor says:
“I want to visit mybusiness.com.”

Step 2: DNS
DNS helps determine where that domain should lead.
“This domain points to this destination.”

Step 3: Connection
The browser establishes a connection with the website's infrastructure, using HTTPS when the site is configured securely.

Step 4: Server/Hosting
The website's infrastructure receives the request and processes it.

Step 5: Website Response
The necessary files and resources are sent back to the visitor's browser.

Step 6: Your Website Appears
The browser processes those resources and displays the website.
:::

All of this can happen incredibly quickly.

Most people never think about what's happening underneath.

They simply type a domain and see a website.

## Why Should a Business Owner Care?

You don't need to become a developer.

But understanding the basics can help you make better decisions when building your business online.

When someone tells you:

“You need a domain, hosting, SSL and deployment.”

You should at least understand what those things mean and what purpose they serve.

> You're not just paying for random technical terms.

You're paying for different pieces that help your website become accessible and usable on the internet.

Here's the simple version:

:::terms
Domain: The name people use to find your website.
Hosting: The service and infrastructure used to run and serve your website.
Server: The computing infrastructure that processes requests and delivers resources.
DNS: Helps connect your domain name to the correct destination.
SSL/TLS: Helps encrypt the connection between visitors and your website.
Deployment: Makes your website or its latest version available in its online environment.
:::

They're related, but they're not the same thing.

## The Next Time a Developer Says “You Need a Domain and Hosting”...

You'll know what they mean.

You have the name people use to find you.

You have the infrastructure where your website runs.

DNS helps connect the name to the right destination.

Servers process requests and deliver your website.

HTTPS helps protect the connection.

And deployment puts your website online so people can access it.

The web looks incredibly simple from the outside.

You type a name.

A website appears.

But behind that simple experience, there's quite a bit happening.

> And understanding the basics doesn't require you to become a developer.

Sometimes, you just need someone to explain the technology in plain English.

---

PS: What's one website or tech term you've heard a developer use that you've never fully understood? Drop it in the comments. I might break it down in the next post.

I'm Abdulsalam, a Web Developer building websites that don't just look good, but solve real business problems.

I also break down complex tech terms into simple ideas that make sense, because you shouldn't need to be a developer to understand the technology behind your business.
