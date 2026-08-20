import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "营地选址";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "camp_site",
    description: "营地选址：按参数返回露营实战方案。",
    parameters: {"type":{"type":"string","description":"营地地形（山地/河边/海边/森林/草原），默认山地"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const type = a.type || "山地";
  const rows = {
    "山地": { ok: "背风坡、地势平坦的草地/林地边缘", avoid: "山顶风口、悬崖边、枯树下", why: "风大失温、落石危险" },
    "河边": { ok: "距河 30m 以上的平坦高地", avoid: "河滩、干涸河床、低洼处", why: "上游放水/夜雨会暴涨" },
    "海边": { ok: "涨潮线以上的沙地", avoid: "潮间带、礁石区", why: "涨潮会淹没营地" },
    "森林": { ok: "开阔林间、树下无枯枝处", avoid: "枯死大树下（雷击/倒树）", why: "枯木断裂风险" },
    "草原": { ok: "地势稍高、草短处", avoid: "低洼积水处、鼠洞密集区", why: "夜露积水、地面塌陷" },
  };
  const r = rows[type] || rows["山地"];
  return { output: { type, choose: r.ok, avoid: r.avoid, why: r.why, note: "通用原则：避雷击高点、避洪水低点、避落石崖下；下午 4 点前到营地。" } };
})(args),
  }));
}

export { apply, inject, name };
