---
title: "清除缓存"
action: velbus.clear_cache
domain: velbus
description: "清除 Velbus 缓存并开始新的扫描。"
related_actions:
  - velbus.sync_clock
  - velbus.scan
  - velbus.set_memo_text
---

使用此动作清除 Velbus 缓存并开始新的扫描。当你使用 VelbusLink 软件对配置进行更改后，请运行此动作。你可以清除单个模块或所有模块的缓存。

{% include actions/ui_header.md %}

要在自动化或脚本中清除缓存：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Velbus: 清除缓存**。
6. 选择 **配置条目**。可选地，输入模块的 **地址** 以仅清除该模块。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 要向其发送命令的 Velbus 连接。
  required: true
Address:
  description: 十进制格式的模块地址。提供时，仅清除该模块。留空时，清除整个缓存。十进制地址显示在集成页面上所列模块的前方。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `velbus.clear_cache`：

{% example %}
action: |
  action: velbus.clear_cache
  data:
    config_entry: "01JGE8XB3MNPZFA836TTZ3KZ46"
    address: 65
{% endexample %}

这将清除地址为 65 的模块的缓存，然后开始新的扫描。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 要向其发送命令的 Velbus 连接。
  required: true
  type: string
address:
  description: 十进制格式的模块地址。提供时，仅清除该模块。留空时，清除整个缓存。十进制地址显示在集成页面上所列模块的前方。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
