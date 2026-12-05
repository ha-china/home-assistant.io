---
title: "发送命令"
action: homeworks.send_command
domain: homeworks
description: "向 Lutron Homeworks 控制器发送自定义命令。"
---

**Lutron Homeworks: 发送命令**动作会向你的 Lutron Homeworks 控制器发送自定义命令。你可以发送单条命令或命令列表。

此动作不针对实体（entity）。相反，你需要提供要发送到的控制器以及要发送的命令。

除了[控制器支持的命令](https://assets.lutron.com/a/documents/hwi%20rs232%20protocol.pdf)之外，还支持特殊命令 `DELAY <ms>`，其中 `<ms>` 是继续执行前等待的毫秒数。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）发送命令：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Lutron Homeworks: 发送命令**。
6. 输入 **控制器 ID** 和要发送的 **命令**。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Controller ID:
  description: 命令发送到的控制器。
  required: true
Command:
  description: 要发送给控制器的命令。可以是单条命令或命令列表。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `homeworks.send_command`。一个基本示例如下：

{% example %}
action: |
  action: homeworks.send_command
  data:
    controller_id: "homeworks"
    command: "KBP, [02:08:02:01], 1"
{% endexample %}

这会向控制器发送一条命令。

### YAML 中的选项

{% options_yaml %}
controller_id:
  description: 命令发送到的控制器。
  required: true
  type: string
command:
  description: >
    要发送给控制器的命令。可以是单条命令或命令列表。特殊命令
    `DELAY <ms>` 会在继续执行前等待给定的毫秒数。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

要按顺序发送多条命令，请传入一个列表。以下示例发送 `KBP`，等待 0.5 秒，然后发送 `KBR`，以模拟持续半秒的键盘按键操作：

{% example %}
action: |
  action: homeworks.send_command
  data:
    controller_id: "homeworks"
    command:
      - "KBP, [02:08:02:01], 1"
      - "DELAY 500"
      - "KBR, [02:08:02:01], 1"
{% endexample %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在日落时模拟键盘按键

此自动化每天日落时在你的 Homeworks 控制器上模拟一次键盘按键，你可以用它来调用键盘上已编程的场景。

- **触发器**：日落
- **动作**：Lutron Homeworks: 发送命令（按下并释放键盘按键，中间有短暂延迟）
  - **控制器**：`homeworks`

{% details "YAML example for recalling evening scene at sunset" %}

{% example %}
automation: |
  alias: "Recall evening scene at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: homeworks.send_command
      data:
        controller_id: "homeworks"
        command:
          - "KBP, [02:08:02:01], 1"
          - "DELAY 500"
          - "KBR, [02:08:02:01], 1"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
