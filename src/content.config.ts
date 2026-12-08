import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Chuỗi có thể chứa `lệnh` trong dấu backtick, được hiển thị thành <code>. */
const text = z.string().min(1);
const pair = z.tuple([z.string(), z.string()]);

const topic = z
  .object({
    chapter: z.string(),
    id: z.string().regex(/^[a-z0-9-]+$/, 'id chỉ gồm chữ thường, số, gạch ngang'),
    title: text,
    subtitle: text,
    remember: text,
    easy: text,
    analogy: text,
    events: z.array(text).min(1),
    table: z.object({ head: z.array(z.string()), rows: z.array(z.array(z.string())) }).optional(),
    code: z
      .object({
        caption: text,
        lines: z.array(z.object({ cmd: z.string(), note: text })).min(1),
      })
      .optional(),
    fixes: z.array(text).optional(),
    mistakes: z.array(text).min(1),
    terms: z.array(z.object({ term: text, def: text })).min(1),
    senior: z.array(text).min(1),
    tryIt: z.boolean().optional(),
    lab: z.string().optional(),
    related: z.array(z.object({ course: z.string(), topic: z.string(), why: text })).optional(),
  })
  .superRefine((t, ctx) => {
    t.table?.rows.forEach((r, i) => {
      if (r.length !== t.table!.head.length)
        ctx.addIssue({ code: 'custom', message: `Bảng của "${t.id}": dòng ${i + 1} có ${r.length} ô, tiêu đề có ${t.table!.head.length}` });
    });
  });

const courses = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/courses' }),
  schema: z
    .object({
      order: z.number(),
      station: z.string(),
      shortName: text,
      fullName: text,
      instructors: text,
      source: text,
      lessons: z.number().int().positive(),
      level: text,
      category: text,
      summary: text,
      tags: z.array(z.string()),
      theme: z.object({ accent: pair, strip: pair, pale: pair }),
      playground: z.string().optional(),
      reviewed: z.string().regex(/^\d{4}-\d{2}$/),
      hero: z.object({ title: text, lead: text, facts: z.array(pair) }),
      why: z.object({ title: text, html: text }).nullable(),
      chapters: z.array(z.object({ id: z.string(), title: text, range: text })).min(1),
      topics: z.array(topic).min(1),
      next: z.object({ title: text, lead: text, items: z.array(z.object({ h: text, html: text })) }).nullable(),
      cheatsheet: z.array(z.object({ title: text, rows: z.array(z.object({ cmd: text, desc: text })) })),
      quiz: z.array(
        z.object({ topic: z.string(), q: text, options: z.array(text).min(2), answer: z.number().int().min(0), explain: text }),
      ),
    })
    .superRefine((c, ctx) => {
      const ids = new Set<string>();
      const chapters = new Set(c.chapters.map((x) => x.id));
      c.topics.forEach((t) => {
        if (ids.has(t.id)) ctx.addIssue({ code: 'custom', message: `Trùng id chủ đề "${t.id}"` });
        ids.add(t.id);
        if (!chapters.has(t.chapter)) ctx.addIssue({ code: 'custom', message: `Chủ đề "${t.id}" thuộc chương "${t.chapter}" không tồn tại` });
      });
      c.quiz.forEach((q, i) => {
        if (!ids.has(q.topic)) ctx.addIssue({ code: 'custom', message: `Câu hỏi ${i + 1} trỏ tới chủ đề "${q.topic}" không tồn tại` });
        if (q.answer >= q.options.length) ctx.addIssue({ code: 'custom', message: `Câu hỏi ${i + 1}: đáp án vượt số lựa chọn` });
      });
    }),
});

export const collections = { courses };
