# PipelineViz lab starter

A tiny cart service for the **Real GitHub Labs** in the PipelineViz CI/CD Academy.
You build its CI/CD pipeline yourself, on your own GitHub repository, and the Academy
checks your progress through the GitHub API.

```
npm ci         # install (there are no dependencies, but CI should still use ci)
npm test       # node:test, no framework needed
npm run lint
npm run build  # writes dist/
npm start      # http://localhost:3000/health and /cart
```

There is deliberately **no workflow yet**: `.github/workflows/` is yours to write.

Open PipelineViz → Academy → **Real GitHub labs**, enter `your-name/your-repo`,
and follow the labs in order. Keep the repository **public** so the Academy can read
its Actions runs without a token.
