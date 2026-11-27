import { put, list, get, head } from "@vercel/blob";
import { timingSafeEqual } from "node:crypto";

function csvCell(value) {
  let text = String(value);
  if (/^[\s]*[=+@-]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"','""') + '"';
}

export default async function handler(req,res) {
  res.setHeader("Cache-Control","private, no-store");
  if (req.method === "GET") {
    const key = process.env.IDEIAS_EXPORT_KEY;
    const actual = Buffer.from(req.headers.authorization || "");
    const expected = Buffer.from("Bearer " + key);
    if (!key || actual.length !== expected.length || !timingSafeEqual(actual, expected)) return res.status(401).end();
    const rows = [];
    let cursor;
    do {
      const page = await list({prefix:"ideias/",cursor});
      for (const item of page.blobs) {
        const file = await get(item.pathname,{access:"private"});
        if (!file || file.statusCode !== 200) throw Error("Leitura incompleta");
        const idea = await new Response(file.stream).text();
        rows.push([item.uploadedAt,idea]);
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    rows.sort((a,b)=>a[0]-b[0]);
    const format = new Intl.DateTimeFormat("pt-BR",{timeZone:"America/Fortaleza",dateStyle:"short",timeStyle:"medium"});
    const csv = ["Data e hora (Fortaleza);Ideia",...rows.map(([date,idea])=>[format.format(date),idea].map(csvCell).join(";"))].join("\r\n");
    res.setHeader("Content-Type","text/csv; charset=utf-8");
    res.setHeader("Content-Disposition",'attachment; filename="ideias-da-feira.csv"');
    return res.status(200).send("\uFEFF"+csv);
  }
  if (req.method !== "POST") return res.status(405).end();
  if (!req.headers["content-type"]?.startsWith("application/json")) return res.status(415).end();
  const {id,ideia} = req.body || {};
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id) || typeof ideia !== "string" || !ideia.trim() || ideia.length>1000) return res.status(400).end();
  const path = "ideias/"+id+".txt";
  try {
    await put(path,ideia.trim(),{access:"private",addRandomSuffix:false,allowOverwrite:false,contentType:"text/plain; charset=utf-8"});
  } catch (error) {
    const existing = await head(path).catch(()=>null);
    if (!existing) throw error;
  }
  return res.status(201).json({recebida:true});
}