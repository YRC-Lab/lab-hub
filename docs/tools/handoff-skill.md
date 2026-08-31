---
sidebar_position: 3
---

# handoff — 對話交接 skill

給 Claude Code 用的 skill。對話講太長的時候，它會把整段對話壓縮成一份交接文件，讓你可以開新對話接著做，而不用把舊對話整個貼過去。

**原始碼**：https://github.com/barley-dev/claude-handoff-skill

## 解決什麼問題

用 AI 做長期專案會遇到一個狀況：對話越拉越長，裡面累積了一堆決定、改過的檔案、試過但行不通的方向。想開新對話重新開始，這些東西就全沒了；把舊對話整段貼過去，又貴又雜。

這個 skill 做的是**挑重點**：讀完整段對話，只留下一個新對話真正需要知道的部分。

## 安裝

```bash
git clone https://github.com/barley-dev/claude-handoff-skill.git
cd claude-handoff-skill
./install.sh
```

裝完重開 Claude Code，用 `/skills` 確認 `handoff` 有出現在清單裡。

## 怎麼用

在任何對話裡直接說：

```
交接
```

英文觸發詞是 `handoff`、`wrap up`、`session end`。

它會產生兩個東西：

1. 一份交接文件，存在你工作區的 `_handoffs/` 資料夾
2. 一段可以直接複製的訊息，貼到新對話開頭

## 交接文件裡有什麼

- 這次對話原本要做到哪裡
- 做完了什麼（附可驗證的證據，不是「應該好了」）
- 還沒做完的、卡住的
- 做過哪些決定，**以及為什麼這樣決定**
- 改過哪些檔案

最後一項特別重要——沒寫原因的話，下一個對話很可能把你已經否決過的方案再提一次。

## 想要人看得懂的版本

預設產出是給模型讀的，寫得很密。如果你想要自己之後回頭看，觸發的時候講清楚：

```
交接，寫成我之後看得懂的樣子
```

## 設定（可以跳過）

不設定也能用，它會自己判斷工作區位置。要指定的話，在 `CLAUDE.md` 裡寫：

```markdown
WORKSPACE_ROOT: ~/projects/我的專案
```

其他可調整的項目在專案的 `references/user-config.md` 裡。
