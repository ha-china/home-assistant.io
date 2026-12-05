---
title: "发送命令"
action: ps4.send_command
domain: ps4
description: "模拟按下 PlayStation 4 上的按钮。"
---

**Sony PlayStation 4: Send command**（发送命令）动作会模拟按下 PlayStation 4 上的按钮。它模拟了 PS4 Second Screen App 中可用的按钮，因此您可以通过自动化或脚本来操作主机。这些并非 DualShock 4 手柄上的按钮。

{% include actions/ui_header.md %}

要从自动化或脚本发送命令：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Sony PlayStation 4: Send command**。
6. 选择您的 PlayStation 4 的 **实体** 以及要发送的 **命令**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，请使用 **实体** 字段来选择要向哪台 PlayStation 4 发送命令。

### 用户界面中的选项

{% options_ui %}
Entity:
  description: 要向其发送命令的 PlayStation 4。
  required: true
Command:
  description: 要按下的按钮。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ps4.send_command`。一个基本示例如下：

{% example %}
action: |
  action: ps4.send_command
  data:
    entity_id: media_player.ps4
    command: ps
{% endexample %}

这会按下 `media_player.ps4` 上的 PS（PlayStation）按钮。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: >
    要向其发送命令的 PlayStation 4 的实体 ID 或实体 ID 列表。
  required: true
  type: string
command:
  description: 要按下的按钮。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

**命令** 接受以下值之一，每个值模拟一个按钮：

- `up`：向上滑动
- `down`：向下滑动
- `left`：向左滑动
- `right`：向右滑动
- `enter`：确认
- `back`：返回
- `option`：Option
- `ps`：PS（PlayStation）
- `ps_hold`：长按 PS

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
