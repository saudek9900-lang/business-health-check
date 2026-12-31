# Business health check

Ten questions about a small business. The owner gets a score out of 100 and the three things to fix first.

**Try it live:** [business-health-check-phi.vercel.app](https://business-health-check-phi.vercel.app)

## The business question

An owner with ten problems usually works on the loudest one. This check puts the problems in order, so the most urgent one gets fixed first.

## What you get

- **A score out of 100**, with a plain word for it
- **Three fixes, in order.** Each has a reason, one action to take now and a sign that it worked
- **Scores for five areas:** cash, profit, customers, getting found and day-to-day work
- **A copy button**, to send the result to a partner or an accountant

## How it works

1. Each question has four answers, worth 0, 3, 7 and 10 points. Ten best answers make 100.
2. Each area is the total of its two questions, out of 20.
3. The answer with the fewest points is fixed first. When two are equal, cash comes before profit, then customers, getting found and day-to-day work, because running out of cash hurts soonest.

| Score | Word |
|---|---|
| Under 40 | Needs attention |
| 40 to 69 | Steady, with gaps |
| 70 to 89 | Healthy |
| 90 and above | Strong |

## What I would tell the example shop

The made-up spice shop scores 40. It should check its prices first, then bring past customers back, then build a cash cushion.

## Limits

- The questions and points are a simple guide. They are not an industry standard, and the score is not compared with other businesses.
- It relies on honest answers.
- The best use is to repeat it every three months and compare the scores.

## Your answers

They are saved in your own browser and sent nowhere.

## How it was made

Built with AI tools, which wrote the code. It is plain HTML, CSS and JavaScript with no libraries. The questions are in `questions.js` and the scoring is in `calc.js`.

- Try it on your computer: open `index.html`
- Check the scoring: `node --test tests/*.js`
