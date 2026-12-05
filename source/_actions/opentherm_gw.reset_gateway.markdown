---
title: "重置网关"
action: opentherm_gw.reset_gateway
domain: opentherm_gw
description: "重置 OpenTherm Gateway。"
---

**OpenTherm Gateway: Reset gateway**（重置网关）动作会重置您的 OpenTherm Gateway。这将重启网关并清除所有生效的覆盖设置。

{% include actions/ui_header.md %}

要在自动化或脚本中重置网关：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation**（创建自动化）> **Create new automation**（创建新自动化）。
3. 如果您正在设置新的自动化，请在 **When**（当……时）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Reset gateway**（重置网关）。
6. 输入 **Gateway ID**（网关 ID）。
7. 选择 **Save**（保存）。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway ID:
  description: OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `opentherm_gw.reset_gateway`。一个基本示例如下：

{% example %}
action: |
  action: opentherm_gw.reset_gateway
  data:
    gateway_id: opentherm_gateway
{% endexample %}

这将重置 ID 为 `opentherm_gateway` 的 OpenTherm Gateway。

### YAML 中的选项

{% options_yaml %}
gateway_id:
  description: >
    OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
