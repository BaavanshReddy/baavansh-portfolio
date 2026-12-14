import { expect, test } from "@playwright/test";

const REQUIRED_LINKS = [
  "https://github.com/BaavanshReddy",
  "https://www.linkedin.com/in/baavansh-reddy-gundlapalli",
  "https://pypi.org/project/agentmemry/",
  "mailto:baavanshreddy@gmail.com",
  "https://github.com/BaavanshReddy/agentmemry",
  "https://github.com/BaavanshReddy/baavansh-portfolio",
  "https://github.com/BaavanshReddy/tinyl-compiler",
  "https://github.com/BaavanshReddy/neural-net-from-scratch",
  "https://github.com/BaavanshReddy/risc-v-simulator",
  "https://github.com/BaavanshReddy/linux-filesystem",
  "https://github.com/BaavanshReddy/RUPizza",
  "https://github.com/BaavanshReddy/campus-event-scraper",
  "https://github.com/BaavanshReddy/LLM_factcheck",
  "https://github.com/BaavanshReddy/mlops-deployment-lab",
];

test("all existing contact, profile, and project links are still present", async ({
  page,
}) => {
  await page.goto("/");
  const hrefs = await page.$$eval("a[href]", (as) =>
    as.map((a) => (a as HTMLAnchorElement).getAttribute("href")),
  );
  for (const l of REQUIRED_LINKS) expect(hrefs, l).toContain(l);
});

for (const path of [
  "/",
  "/forward-deployed",
  "/projects/mlops-deployment-lab",
  "/projects/responsible-ai-evaluation",
  "/projects/neural-network-training-benchmark",
]) {
  test(`external links on ${path} are well-formed and open safely`, async ({
    page,
  }) => {
    await page.goto(path);
    const links = await page.$$eval("a[href^='http']", (as) =>
      as.map((a) => ({
        href: a.getAttribute("href")!,
        target: a.getAttribute("target"),
        rel: a.getAttribute("rel"),
      })),
    );
    expect(links.length).toBeGreaterThan(3);
    for (const l of links) {
      expect(() => new URL(l.href)).not.toThrow();
      expect(l.href.startsWith("https://"), l.href).toBe(true);
      expect(l.href).not.toContain("[[");
      expect(l.target, l.href).toBe("_blank");
      expect(l.rel ?? "", l.href).toContain("noreferrer");
    }
  });
}

test("portfolio does not link to or serve the old résumé", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.locator('a[href="/resume.pdf"]')).toHaveCount(0);
  const res = await request.get("/resume.pdf");
  expect(res.status()).toBe(404);
});

test("the role page links verified work and retains general portfolio navigation", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Applied AI and Delivery" })
    .last()
    .click();
  await expect(page).toHaveURL(/forward-deployed$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Forward Deployed Engineering",
  );
  await expect(
    page.getByText(/spoke directly with nontechnical stakeholders/),
  ).toBeVisible();
  for (const name of [
    "Document Review Lab",
    "AgentMemry",
    "LLM FactCheck",
    "HealthResearch OMOP Lab",
    "MLOps Deployment Lab",
  ]) {
    await expect(
      page.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
  }
  await expect(
    page.getByRole("link", { name: "See all projects" }),
  ).toHaveAttribute("href", "/#work");
  await page.getByRole("link", { name: "Read case study" }).click();
  await expect(page).toHaveURL(/projects\/mlops-deployment-lab$/);
});
