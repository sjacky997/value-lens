import { Link } from "react-router-dom";

import Card from "../components/Card.jsx";

export default function AdminStub() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">管理後台</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          此頁目前為佔位頁，將於 Stage 3 提供完整功能。
        </p>
      </div>

      <Card title="下一階段功能">
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>Admin 登入（HttpOnly Cookie）與路由守衛</li>
          <li>企業、財報、評分的新增 / 編輯 / 發布</li>
          <li>AI 草稿審核（before / after diff）</li>
          <li>審計紀錄查詢與匯出</li>
          <li>JSON 匯入、差異預覽與清除紀錄（含快照）</li>
        </ul>
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
          第一版（Stage 0–2）只實作公開唯讀頁面；所有寫入 API 與認證會在下一階段補上。
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
        >
          返回首頁
        </Link>
      </Card>
    </div>
  );
}
