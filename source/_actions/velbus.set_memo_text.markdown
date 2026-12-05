---
title: "设置备忘录文本"
action: velbus.set_memo_text
domain: velbus
description: "在 Velbus 模块的显示屏上显示备忘录文本。"
related_actions:
  - velbus.sync_clock
  - velbus.scan
  - velbus.clear_cache
---

使用此动作在 VMBGPO、VMBGPOD 和 VMBELO 等 Velbus 模块的显示屏上显示备忘录文本。请确保模块页面已配置为显示备忘录文本。

{% include actions/ui_header.md %}

要从自动化或脚本中设置备忘录文本：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Velbus: Set memo text**。
6. 选择 **配置条目**，输入模块 **地址** 以及要显示的 **备忘录文本**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 要发送命令的 Velbus 连接。
  required: true
Address:
  description: 模块地址，十进制格式。十进制地址显示在集成页面上所列模块的前方。
  required: true
Memo text:
  description: 要显示的文本，最多 64 个字符。留空时将清除备忘录文本。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `velbus.set_memo_text`：

{% example %}
action: |
  action: velbus.set_memo_text
  data:
    config_entry: "01JGE8XB3MNPZFA836TTZ3KZ46"
    address: 65
    memo_text: "It's trash day"
{% endexample %}

这将在地址为 65 的模块上显示该文本。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 要发送命令的 Velbus 连接。
  required: true
  type: string
address:
  description: 模块地址，十进制格式。十进制地址显示在集成页面上所列模块的前方。
  required: true
  type: integer
memo_text:
  description: 要显示的文本，最多 64 个字符。留空时将清除备忘录文本。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
