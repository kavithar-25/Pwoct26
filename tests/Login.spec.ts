/// <reference types="node" />
import {test,chromium} from "@playwright/test"


test("Launch Browser", async ()=>{


const browser = await chromium.launch() // First action


const context = await browser.newContext() // Second action : newContext() // Incognito / Inprivate session


const page = await context.newPage()     // Third action : newPage() // blank page


await page.goto("https://www.amazon.in/");



})


