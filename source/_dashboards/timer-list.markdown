---
type: card
title: "计时器列表卡片"
sidebar_label: 计时器列表
description: "计时器列表卡片以实时倒计时的方式在计时器列表中显示计时器，并允许您启动、暂停、延长和取消它们。"
related:
  - docs: /integrations/timer_list/
    title: 计时器列表集成
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
---

计时器列表卡片显示[计时器列表](/home-assistant/integrations/timer_list/) {% term entity %} 的计时器。每个计时器显示其剩余时间（实时倒计时）和一个进度条。您可以从该卡片启动新的计时器，也可以暂停活动中的计时器、恢复已暂停的计时器、为活动或已暂停的计时器增加时间，以及取消计时器。

计时器列表由另一个 {% term integration %} 提供。如果您没有任何计时器列表实体，该卡片将没有内容可显示。

## 将计时器列表卡片添加到仪表盘

1. [使用 **Add card** 按钮添加卡片](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)。
   - 在 **By card** 对话框中，选择 **Timer list** 卡片。
2. 在 **Entity** 下拉菜单中，选择您要显示的计时器列表。
3. 可选：输入 **Title** 并选择一个 **Theme**。
4. 如果您不希望人们从此卡片启动新的计时器，请开启 **Hide the add timer button**。
5. 选择 **Save**。

## 使用卡片

- 要启动计时器，请选择卡片顶部的 **Add timer**。输入 **Duration**，可选输入 **Name**，然后选择 **Start**。
  - 没有名称的计时器会以其原始时长显示，例如 **5 minutes**。
- 要暂停或恢复计时器，请选择计时器旁边的 **Pause** {% icon "mdi:pause" %} 或 **Resume** {% icon "mdi:play" %}。已暂停的计时器会在其名称后显示 **(paused)**。
- 要为计时器增加一分钟，请选择 **+1:00**。
- 要取消计时器，请选择计时器旁边的 **Cancel** {% icon "mdi:close" %}。

当计时器完成时，其名称后会显示 **(finished)**，并移动到列表顶部。它会保持可见 5 分钟，以便您查看是哪个计时器刚刚响铃。要提前移除它，请选择 **Remove** {% icon "mdi:close" %}。接下来是活动中的计时器，然后是已暂停的计时器。在每个分组内，最先完成的计时器排在最上面。

如果没有活动、暂停或刚完成的计时器，卡片会显示 **No active timers**。

并非每个集成都支持所有功能。卡片只显示计时器列表所支持的按钮。例如，如果计时器列表无法暂停计时器，则不会显示 **Pause** 按钮。

### 计时器列表对话框

当您在仪表盘的其他位置（例如[实体卡片](/home-assistant/dashboards/entities/)中）选择一个计时器列表实体时，其对话框会显示相同的计时器列表。在该对话框中，**Add timer** 按钮位于列表底部。

## YAML 配置

此卡片的所有选项都可以通过用户界面进行配置。

当您使用 YAML 模式，或者只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`timer-list`"
  type: string
entity:
  required: true
  description: 要显示的计时器列表的实体 ID。它必须是 `timer_list` 域的实体。
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
theme:
  required: false
  description: 使用任何已加载的主题来覆盖此卡片当前使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
hide_create:
  required: false
  description: 隐藏 **Add timer** 按钮，这样就无法从卡片启动计时器。您仍然可以暂停、延长和取消列表中的计时器。
  type: boolean
  default: false
{% endconfiguration %}

## 示例

显示厨房计时器并带有标题：

```yaml
type: timer-list
entity: timer_list.kitchen
title: "Kitchen timers"
```

显示不带 **Add timer** 按钮的计时器，例如在只能通过语音启动计时器的壁挂平板上：

```yaml
type: timer-list
entity: timer_list.kitchen
hide_create: true
```
