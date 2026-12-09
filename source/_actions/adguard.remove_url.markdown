---
title: "移除 URL"
action: adguard.remove_url
domain: adguard
description: "从 AdGuard Home 中移除一个过滤器订阅。"
related_actions:
  - adguard.add_url
  - adguard.enable_url
  - adguard.disable_url
  - adguard.refresh
  - adguard.pause_protection
---

**AdGuard Home: 移除 URL** 动作会从 AdGuard Home 中删除一个过滤器订阅。AdGuard Home 会停止使用该列表中的规则，并彻底移除该订阅。

你可以用它来清理不再需要的阻止列表，例如之前临时添加的列表。如果你只是想暂时关闭某个列表而保留它，请改用[禁用 URL](/home-assistant/actions/adguard.disable_url/)。

{% include actions/ui_header.md %}

要从自动化或脚本中移除一个过滤器订阅：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在别的对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **AdGuard Home: 移除 URL**。
6. 输入你想移除的过滤列表的 **URL**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
URL:
  description: 要移除的过滤器订阅 URL。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `adguard.remove_url`。一个基本示例如下：

{% example %}
action: |
  action: adguard.remove_url
  data:
    url: "https://www.example.com/filter/1.txt"
{% endexample %}

这会从 AdGuard Home 中移除匹配的过滤器订阅。

### YAML 中的选项

{% options_yaml %}
url:
  description: >
    要移除的过滤器订阅 URL。
  required: true
  type: string
{% endoptions_yaml %}

## 须知

- 你提供的 URL 必须与订阅 URL 完全一致。你可以在 AdGuard Home 界面的 **过滤器** > **DNS 阻止列表** 下找到确切的 URL。
- 若要暂时关闭某个列表而不删除它，请改用[禁用 URL](/home-assistant/actions/adguard.disable_url/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在学习时间结束后移除阻止列表

当学习时间结束时，移除之前添加的额外阻止列表，以便恢复正常浏览。

- **触发器**：状态改变
  - **实体**：学习时间辅助元素
  - **到**：关闭
- **动作**：AdGuard Home: 移除 URL

{% details "学习时间结束时移除阻止列表的 YAML 示例" %}

{% example %}
automation: |
  alias: "移除学习时间阻止列表"
  triggers:
    - trigger: state
      entity_id: input_boolean.study_time
      to: "off"
  actions:
    - action: adguard.remove_url
      data:
        url: "https://www.example.com/study-blocklist.txt"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
