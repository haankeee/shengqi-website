import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';

export const POST: APIRoute = async ({ request }) => {
  const data = await request.formData();
  const name = data.get('name')?.toString().trim();
  const phone = data.get('phone')?.toString().trim();
  const company = data.get('company')?.toString().trim() || '';
  const product = data.get('product')?.toString().trim();
  const message = data.get('message')?.toString().trim() || '';

  // 验证必填
  if (!name || !phone || !product) {
    return new Response(JSON.stringify({ error: '请填写所有必填字段' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // 验证姓名长度
  if (name.length < 2 || name.length > 20) {
    return new Response(JSON.stringify({ error: '姓名长度需在2-20个字符之间' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // 验证手机号
  if (!/^1[3-9]\d{9}$/.test(phone)) {
    return new Response(JSON.stringify({ error: '请输入有效的手机号码' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const inquiry = {
    id: Date.now().toString(36),
    name,
    phone,
    company,
    product,
    message,
    createdAt: new Date().toISOString(),
  };

  // 保存到 JSON 文件
  const dataDir = path.join(process.cwd(), 'data', 'inquiries');
  fs.mkdirSync(dataDir, { recursive: true });
  const filePath = path.join(dataDir, `${inquiry.id}.json`);
  fs.writeFileSync(filePath, JSON.stringify(inquiry, null, 2), 'utf-8');

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
