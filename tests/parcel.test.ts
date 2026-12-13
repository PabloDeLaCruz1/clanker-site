import assert from "node:assert/strict";
import test from "node:test";
import { stages } from "../src/app/use-cases/parcel";
import { getMarkdownDoc } from "../src/lib/content";

test("the parcel exercise follows every numbered job in the published guide", async () => {
  const { content } = await getMarkdownDoc("use-cases.md");
  const headings = Array.from(content.matchAll(/^## \d+\) (.+)$/gm), (match) => match[1]);
  assert.deepEqual(stages.map(({ title }) => title), headings);
  for (const step of stages) {
    assert.notEqual(step.missing.output, step.depot.output, step.title);
    assert.notEqual(step.missing.headline, step.depot.headline, step.title);
  }
});

test("a missing scan never turns into a location or a delivery promise", () => {
  const [capture, decide, execute, monitor, report] = stages;
  assert.match(capture.missing.output, /location: unknown/i);
  assert.match(decide.missing.output, /shipping/i);
  assert.match(execute.missing.output, /shipping team/i);
  assert.match(monitor.missing.output, /shipping lead/i);
  assert.match(report.missing.output, /shipping.+pending review/i);
  for (const step of stages) {
    assert.doesNotMatch(step.missing.output, /North Depot|09:42|out for delivery|will arrive/i);
  }
});

test("a depot scan changes the handoff without closing the case", () => {
  const [capture, decide, execute, monitor, report] = stages;
  assert.match(capture.depot.output, /09:42/);
  assert.match(capture.depot.output, /North Depot/);
  assert.match(decide.depot.output, /support.+09:42/i);
  assert.match(execute.depot.output, /North Depot.+9:42/);
  assert.doesNotMatch(execute.depot.output, /out for delivery|will arrive/i);
  assert.match(monitor.depot.output, /support.+carrier/i);
  assert.match(report.depot.output, /support.+pending review/i);
});
