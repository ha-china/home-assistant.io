---
title: "添加 URL"
action: adguard.add_url
domain: adguard
description: "向 AdGuard Home 添加新的过滤器订阅。"
related_actions:
  - adguard.remove_url
  - adguard.enable_url
  - adguard.disable_url
  - adguard.refresh
  - adguard.pause_protection
---

**AdGuard Home: 添加 URL** 动作会让 AdGuard Home 订阅新的过滤器列表。AdGuard Home 会从你提供的 URL 下载规则，并开始屏蔽该列表中的域名。

当你只想在需要时才启用额外的屏蔽列表时，这会很方便。例如，在考试周使用更严格的列表，或在节假日前后使用季节性列表，而不必在 AdGuard Home 界面中手动添加。

{% include actions/ui_header.md %}

要从自动化或脚本添加过滤器订阅：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开已有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **AdGuard Home: 添加 URL**。
6. 输入订阅的 **名称** 和过滤器列表的 **URL**。
7. 选择 **保存**。

此动作不支持目标。在界面中，不会提示你选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
Name:
  description: 过滤器订阅的名称。
  required: true
URL:
  description: 要订阅的过滤器 URL，其中包含过滤规则。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `adguard.add_url`。一个基本示例如下：

{% example %}
action: |
  action: adguard.add_url
  data:
    name: "Example blocklist"
    url: "https://www.example.com/filter/1.txt"
{% endexample %}

这会让 AdGuard Home 订阅给定 URL 处的过滤器列表。

### YAML 中的选项

{% options_yaml %}
name:
  description: >
    过滤器订阅的名称。
  required: true
  type: string
url:
  description: >
    要订阅的过滤器 URL，其中包含过滤规则。
  required: true
  type: string
{% endoptions_yaml %}

## 了解事项

- 新添加的订阅会立即启用。
- AdGuard Home 在下载完列表之前不会按新规则进行屏蔽。要立即应用这些规则，请在此动作之后执行 [刷新](/home-assistant/actions/adguard.refresh/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在学习时间添加更严格的屏蔽列表

当学习时间开始时，订阅额外的屏蔽列表，并刷新 AdGuard Home，使规则立即生效。

- **触发器**：状态改变
  - **实体**：学习时间辅助元素
  - **变为**：开启
- **动作**：AdGuard Home: 添加 URL，随后是 AdGuard Home: 刷新

{% details "在学习时间添加屏蔽列表的 YAML 示例" %}

{% example %}
automation: |
  alias: "Add study-time blocklist"
  triggers:
    - trigger: state
      entity_id: input_boolean.study_time
      to: "on"
  actions:
    - action: adguard.add_url
      data:
        name: "Study-time blocklist"
        url: "https://www.example.com/study-blocklist.txt"
    - action: adguard.refresh
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
