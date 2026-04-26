---
name: playwright-explore-website
description: 'Explore and interact with a website using Playwright MCP, including navigation, element inspection, and basic automation.'
---

# Website Exploration with Playwright MCP

This skill guides you through exploring and interacting with a website using Playwright MCP. It is designed for QA engineers, SDETs, and developers who want to:
- Navigate to a target website
- Inspect and interact with page elements
- Automate basic actions (click, fill, extract data)
- Document findings and next steps

## Workflow Steps

1. **Define Exploration Goal**
   - What is the purpose? (e.g., smoke test, element mapping, workflow validation)
2. **Navigate to Target URL**
   - Use Playwright MCP to open the specified website.
3. **Element Discovery**
   - Inspect page structure (DOM, selectors, visible elements)
   - Identify key elements for interaction (forms, buttons, links, etc.)
4. **Interact with Elements**
   - Perform actions: click, fill, select, upload, etc.
   - Capture screenshots or logs as needed
5. **Document Observations**
   - Note any issues, unexpected behaviors, or UI/UX findings
6. **Review and Next Steps**
   - Summarize what was explored
   - Propose next actions (e.g., automate a flow, report a bug, expand coverage)

## Quality Criteria
- All steps are reproducible and documented
- Element selectors are robust and maintainable
- No destructive actions unless explicitly approved
- Observations are clear and actionable

## Example Prompts
- "Explore the login page of https://example.com and list all input fields."
- "Navigate to the dashboard and click the 'Generate Report' button."
- "Inspect the checkout form and document all required fields."

## Related Customizations
- Add a checklist for accessibility review
- Extend to automate end-to-end flows
- Integrate with bug tracking for issue reporting
