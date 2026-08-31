---
sidebar_position: 2
---

# doc2md — 文件轉 Markdown

把 PDF、Word、PowerPoint、Excel 等格式轉成乾淨的 Markdown。針對學術論文和教科書做過調整，會自動移除期刊頁首頁尾和下載浮水印。

**原始碼**：https://github.com/barley-dev/doc2md

## 為什麼要轉成 Markdown

把論文轉成 Markdown 之後，可以丟給 AI 讀、可以放進 Obsidian 做筆記、可以用文字搜尋。PDF 這三件事都做不到。

## 安裝

需要先有 Python 3。

```bash
git clone https://github.com/barley-dev/doc2md.git
cd doc2md
pip install -r requirements.txt
```

處理 PDF 以外的格式（Word、PPT 等）還需要安裝 [LibreOffice](https://www.libreoffice.org/)。

## 基本用法

轉一個檔案：

```bash
python3 doc2md.py 論文.pdf
```

轉整個資料夾：

```bash
python3 doc2md.py /路徑/到/資料夾/ --ext .pdf -o ./輸出/
```

## 選對 profile 很重要

這是最影響結果的設定。選錯的話，期刊頁首頁尾會留在文字裡。

| 文件類型 | 指令 |
|---|---|
| 期刊論文（預設） | `python3 doc2md.py paper.pdf` |
| 教科書、講義 | `python3 doc2md.py book.pdf --profile textbook` |
| 其他文件 | `python3 doc2md.py memo.docx --profile default` |

## 常用選項

**只要文字，不要圖**（快很多）：

```bash
python3 doc2md.py paper.pdf --no-images
```

**大部頭書拆成一章一個檔**：

```bash
python3 doc2md.py book.pdf --profile textbook --split --split-level 2
```

會產生每章一個檔案，外加一份 `_TOC.md` 目錄。

**讓 AI 描述圖片內容**（需要 API key）：

```bash
export GOOGLE_API_KEY=你的金鑰
python3 doc2md.py paper.pdf --vlm --vlm-pages 3-8
```

`--vlm-pages` 可以限定只處理某幾頁，省錢。

## 轉完一定要檢查

轉檔跑完不代表結果正確。至少確認這三件事：

1. **標題層級**對不對——有沒有把內文誤判成標題
2. **表格**有沒有垮掉——多欄表格容易被壓成一欄
3. **圖片**有沒有漏——這是最常見的問題

檢查圖片數量：

```bash
grep -c '!\[' 輸出檔.md
```

拿這個數字跟原始 PDF 裡的圖表數量比對。

**圖片大量遺失是已知狀況**，特別是掃描檔和從 Word 匯出的 PDF。程式不會報錯，只會安靜地少掉。遇到這種情況，用專案裡的 `figure-extract/` 工具鏈重新切圖，它會直接從 PDF 的座標把圖裁出來插回去。

## 搭配 Claude Code 使用

專案內附一個 skill，安裝之後 Claude Code 就知道怎麼用這個工具：

```bash
./install-skill.sh
```

裝好之後，在 Claude Code 裡直接說「把這篇 PDF 轉成 Markdown」就會自動處理。
