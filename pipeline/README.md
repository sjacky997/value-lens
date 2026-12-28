# pipeline（Stage 5）

此目錄預留給 Python + LLM 分析流水線，預計流程：

1. `extract.py`：從 PDF / HTML / XBRL 抽取財報數字
2. `to_md.py`：轉成標準化 TXT 財報文字盒與 MD 分析稿
3. `llm_analyze.py`：呼叫 LLM，要求輸出符合 `schemas/analysis.schema.json`
4. `validate.py`：Schema 校驗（Pydantic / jsonschema），失敗即 `rejected`
5. `agent_client.py`：呼叫網站 API 寫入 `draft`，等待 Admin 審核

金融指標公式與演算法參考：`docs/reference/fin-metric-algorithms.md`。
